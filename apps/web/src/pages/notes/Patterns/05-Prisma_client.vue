<template>
  <div id="leftsplit-right" class="ref-page">
    <h1>Prisma Client 速查</h1>
    <p id="project-subtitle">Node.js / TypeScript | Fastify | Prisma ORM</p>
    <p>
      调用模式：<code>await fastify.prisma.模型小驼峰.方法({ 参数 })</code>（如 <code>model ShortUrl</code> → <code>fastify.prisma.shortUrl</code>）。
    </p>

    <p class="ref-index">
      Index :
      <a href="#c-methods">方法总览</a> |
      <a href="#c-crud">核心 CRUD</a> |
      <a href="#c-where">查询条件</a> |
      <a href="#c-select">字段与关联</a> |
      <a href="#c-page">排序与分页</a> |
      <a href="#c-stats">统计聚合</a> |
      <a href="#c-tx">事务与联合唯一</a> |
      <a href="#c-errors">常见错误</a>
    </p>

    <h3 id="c-methods">常用方法总览</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">方法</th>
          <th style="width: 120px;">where 要求</th>
          <th>返回值 / 未找到行为</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>findUnique</code> / <code>OrThrow</code></td>
          <td>必须唯一键</td>
          <td>单条对象；未找到返回 <code>null</code> / 抛 <code>P2025</code></td>
        </tr>
        <tr>
          <td><code>findFirst</code> / <code>OrThrow</code></td>
          <td>任意条件</td>
          <td>第一条匹配对象；未找到返回 <code>null</code> / 抛 <code>P2025</code></td>
        </tr>
        <tr>
          <td><code>findMany</code></td>
          <td>任意条件（可省）</td>
          <td>数组（无匹配返回 <code>[]</code>）</td>
        </tr>
        <tr>
          <td><code>create</code> / <code>createMany</code></td>
          <td>—</td>
          <td>新记录对象 / <code>{ count: number }</code></td>
        </tr>
        <tr>
          <td><code>update</code> / <code>updateMany</code></td>
          <td>唯一键 / 任意条件</td>
          <td>更新后对象（无则抛错） / <code>{ count: number }</code></td>
        </tr>
        <tr>
          <td><code>upsert</code></td>
          <td>必须唯一键</td>
          <td>存在则 <code>update</code>，不存在则 <code>create</code>，返回该对象</td>
        </tr>
        <tr>
          <td><code>delete</code> / <code>deleteMany</code></td>
          <td>唯一键 / 任意条件</td>
          <td>被删对象（无则抛错） / <code>{ count: number }</code></td>
        </tr>
        <tr>
          <td><code>count</code> / <code>aggregate</code> / <code>groupBy</code></td>
          <td>任意条件（可省）</td>
          <td><code>number</code> / 聚合结果对象 / 分组数组</td>
        </tr>
      </tbody>
    </table>

    <h3 id="c-crud">核心 CRUD</h3>

    <h4>查询（单条 / 多条）</h4>
    <pre><code>// 唯一查询（找不到返回 null；OrThrow 版本直接抛错）
const item = await fastify.prisma.shortUrl.findUnique({ where: { code: 'abc123' } })

// 第一条匹配（常配 orderBy 取最新）
const latest = await fastify.prisma.shortUrl.findFirst({
  where: { enabled: true },
  orderBy: { createdAt: 'desc' },
})

// 多条查询（同层条件默认 AND）
const list = await fastify.prisma.shortUrl.findMany({
  where: { enabled: true, clicks: { gte: 10 } },
})</code></pre>

    <h4>创建（单条 / 批量）</h4>
    <pre><code>// 有 @default 的字段可省略
const created = await fastify.prisma.shortUrl.create({
  data: { code: 'abc123', targetUrl: 'https://example.com', userId: 1 },
})

// 批量创建，返回 { count }
const { count } = await fastify.prisma.shortUrl.createMany({
  data: [
    { code: 'aaa111', targetUrl: 'https://example.com/a', userId: 1 },
    { code: 'bbb222', targetUrl: 'https://example.com/b', userId: 1 },
  ],
})</code></pre>

    <h4>更新与 Upsert</h4>
    <pre><code>// 更新单条 + 原子数字操作（increment / decrement / multiply / divide / set）
await fastify.prisma.shortUrl.update({
  where: { code: 'abc123' },
  data: { clicks: { increment: 1 }, enabled: true },
})

// 批量更新
await fastify.prisma.shortUrl.updateMany({
  where: { expiresAt: { lt: new Date() } },
  data: { enabled: false },
})

// 存在则更新，不存在则创建
await fastify.prisma.shortUrl.upsert({
  where: { code: 'abc123' },
  update: { targetUrl: 'https://new.example.com' },
  create: { code: 'abc123', targetUrl: 'https://new.example.com', userId: 1 },
})</code></pre>

    <h4>删除</h4>
    <pre><code>await fastify.prisma.shortUrl.delete({ where: { code: 'abc123' } })
await fastify.prisma.shortUrl.deleteMany({ where: { enabled: false } })
// 注意：deleteMany() 不传 where 会清空整张表</code></pre>

    <h3 id="c-where">where 查询条件</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 170px;">运算符</th>
          <th>含义与写法</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>equals</code> / <code>not</code></td>
          <td>等于（可简写为 <code>code: 'abc'</code>） / 不等于 <code>{ not: 'abc' }</code></td>
        </tr>
        <tr>
          <td><code>gt</code> <code>gte</code> <code>lt</code> <code>lte</code></td>
          <td>数字或日期比较：<code>clicks: { gte: 10, lte: 100 }</code></td>
        </tr>
        <tr>
          <td><code>contains</code> <code>startsWith</code> <code>endsWith</code></td>
          <td>字符串匹配：<code>targetUrl: { contains: 'github.com' }</code></td>
        </tr>
        <tr>
          <td><code>in</code> / <code>notIn</code></td>
          <td>集合匹配：<code>code: { in: ['a', 'b'] }</code></td>
        </tr>
        <tr>
          <td><code>null</code> / <code>{ not: null }</code></td>
          <td>判空：<code>expiresAt: null</code> 或 <code>expiresAt: { not: null }</code></td>
        </tr>
        <tr>
          <td><code>AND</code> / <code>OR</code> / <code>NOT</code></td>
          <td>逻辑组合（同层字段默认 <code>AND</code>）</td>
        </tr>
      </tbody>
    </table>
    <pre><code>// 组合示例：enabled = true 且 (code 或 targetUrl 包含关键词)
const list = await fastify.prisma.shortUrl.findMany({
  where: {
    enabled: true,
    OR: [
      { code: { contains: keyword } },
      { targetUrl: { contains: keyword } },
    ],
  },
})</code></pre>

    <h3 id="c-select">字段选择（select）与关联（include）</h3>
    <p>
      <strong>区别：</strong><code>select</code> 精确指定返回字段（同时收窄 TS 类型）；<code>include</code> 在返回主模型全部字段的基础上附带关联模型。两者不可同层混用。
    </p>
    <pre><code>// 1) select + 嵌套关联 select
const item = await fastify.prisma.shortUrl.findUnique({
  where: { code: 'abc123' },
  select: {
    id: true,
    code: true,
    user: { select: { id: true, name: true } },
  },
})

// 2) include 关联数据（可在内部套 select 限制字段）
const withUser = await fastify.prisma.shortUrl.findUnique({
  where: { code: 'abc123' },
  include: { user: { select: { id: true, email: true } } },
})

// 3) 关联过滤：一对一直接写条件；一对多用 some / every / none
const users = await fastify.prisma.user.findMany({
  where: { shortUrls: { some: { enabled: true } } },
})

// 4) 关联创建：直接传外键 userId，或用 connect / 嵌套 create
await fastify.prisma.shortUrl.create({
  data: {
    code: 'abc123',
    targetUrl: 'https://example.com',
    user: { connect: { id: 1 } },
  },
})</code></pre>

    <h3 id="c-page">排序、分页与去重</h3>
    <pre><code>// 偏移分页 + 总数（最常用）
const [items, total] = await Promise.all([
  fastify.prisma.shortUrl.findMany({
    where: { enabled: true },
    orderBy: [{ clicks: 'desc' }, { createdAt: 'desc' }], // 多字段排序
    skip: (page - 1) * pageSize,
    take: pageSize,
  }),
  fastify.prisma.shortUrl.count({ where: { enabled: true } }),
])

// 游标分页（大数据量连续加载）
const nextItems = await fastify.prisma.shortUrl.findMany({
  take: 10,
  skip: 1,                  // 跳过游标本条
  cursor: { id: lastId },
  orderBy: { id: 'asc' },
})

// 去重：distinct: ['userId']</code></pre>

    <h3 id="c-stats">统计、聚合与分组</h3>
    <pre><code>// 计数
const total = await fastify.prisma.shortUrl.count({ where: { enabled: true } })

// 聚合（_count / _sum / _avg / _min / _max）
const agg = await fastify.prisma.shortUrl.aggregate({
  where: { enabled: true },
  _count: { _all: true },
  _sum: { clicks: true },
  _avg: { clicks: true },
})

// 分组统计
const groups = await fastify.prisma.shortUrl.groupBy({
  by: ['enabled'],
  _count: { _all: true },
  _sum: { clicks: true },
})</code></pre>

    <h3 id="c-tx">联合唯一查询与事务（$transaction）</h3>
    <pre><code>// 联合唯一：@@unique([userId, code]) 默认生成 userId_code（或用自定义 name）
await fastify.prisma.shortUrl.findUnique({
  where: { userId_code: { userId: 1, code: 'abc123' } },
})

// 批量事务（无前后依赖）
const [updated, user] = await fastify.prisma.$transaction([
  fastify.prisma.shortUrl.update({ where: { code: 'abc123' }, data: { clicks: { increment: 1 } } }),
  fastify.prisma.user.findUnique({ where: { id: 1 } }),
])

// 交互式事务（后续步骤依赖前一步结果；内部务必使用 tx）
const res = await fastify.prisma.$transaction(async (tx) => {
  const row = await tx.shortUrl.findUniqueOrThrow({ where: { code: 'abc123' } })
  return tx.shortUrl.update({ where: { id: row.id }, data: { clicks: { increment: 1 } } })
})</code></pre>

    <h3 id="c-errors">常见 Prisma 错误码</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 90px;">错误码</th>
          <th>原因</th>
          <th style="width: 220px;">常见场景</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>P2002</code></td>
          <td>唯一约束冲突</td>
          <td><code>create</code> / <code>update</code> 重复的 <code>@unique</code> 字段</td>
        </tr>
        <tr>
          <td><code>P2025</code></td>
          <td>目标记录不存在</td>
          <td><code>update</code> / <code>delete</code> / <code>*OrThrow</code></td>
        </tr>
        <tr>
          <td><code>P2003</code></td>
          <td>外键约束失败</td>
          <td>传入不存在的 <code>userId</code> 或删除仍被引用的父记录</td>
        </tr>
      </tbody>
    </table>
    <pre><code>import { Prisma } from '@prisma/client'

try {
  await fastify.prisma.shortUrl.create({ data: { code, targetUrl, userId } })
} catch (err) {
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
    return reply.code(409).send({ message: '短码已存在' })
  }
  throw err
}</code></pre>

    <p class="ref-footer">Prisma Client · Quick Reference</p>
  </div>
</template>