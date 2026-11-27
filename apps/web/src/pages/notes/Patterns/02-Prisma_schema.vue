<template>
  <div id="leftsplit-right" class="ref-page">
    <h1>Prisma Schema 速查</h1>
    <p id="project-subtitle">Node.js / TypeScript | Prisma ORM</p>
    <p>
      <code>schema.prisma</code> 日常速查：基本结构、字段类型、属性约束、关联与映射。
    </p>

    <p class="ref-index">
      Index :
      <a href="#s-structure">基本结构</a> |
      <a href="#s-types">字段类型</a> |
      <a href="#s-field-attrs">字段属性</a> |
      <a href="#s-relation">关联与枚举</a> |
      <a href="#s-model-attrs">模型级约束</a> |
      <a href="#s-example">完整示例</a>
    </p>

    <h3 id="s-structure">基本结构</h3>
    <p>
      由 <code>generator</code>（客户端生成）、<code>datasource</code>（数据库连接）、<code>model</code>（数据表）与 <code>enum</code>（枚举）组成。
    </p>
    <pre><code>generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"            // sqlite | postgresql | mysql
  url      = env("DATABASE_URL")
}

model User {
  // 字段名   类型     属性
  id         Int      @id @default(autoincrement())
  email      String   @unique
}</code></pre>

    <h3 id="s-types">常用字段类型与修饰符</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 120px;">类型</th>
          <th>用途</th>
          <th style="width: 240px;">常见写法</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>String</code></td>
          <td>文本（姓名、邮箱、URL）</td>
          <td><code>email String @unique</code></td>
        </tr>
        <tr>
          <td><code>Int / BigInt</code></td>
          <td>普通整数 / 超大整数</td>
          <td><code>clicks Int @default(0)</code></td>
        </tr>
        <tr>
          <td><code>Float / Decimal</code></td>
          <td>浮点数 / 精确金额</td>
          <td><code>price Decimal</code></td>
        </tr>
        <tr>
          <td><code>Boolean</code></td>
          <td>状态开关</td>
          <td><code>enabled Boolean @default(true)</code></td>
        </tr>
        <tr>
          <td><code>DateTime</code></td>
          <td>日期与时间戳</td>
          <td><code>createdAt DateTime @default(now())</code></td>
        </tr>
        <tr>
          <td><code>Json / Bytes</code></td>
          <td>JSON 对象 / 二进制（大文件建议存对象存储）</td>
          <td><code>metadata Json?</code></td>
        </tr>
      </tbody>
    </table>
    <p>
      <strong>修饰符：</strong>无后缀为必填（非 null）；<code>?</code> 表示可空（<code>nickname String?</code>）；<code>[]</code> 表示列表或一对多关联（<code>posts Post[]</code>）。
    </p>

    <h3 id="s-field-attrs">字段级属性（@）</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 145px;">属性</th>
          <th>作用</th>
          <th style="width: 250px;">示例</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>@id</code></td>
          <td>主键（自带唯一与非空，无需再加 <code>@unique</code>）</td>
          <td><code>id Int @id @default(autoincrement())</code></td>
        </tr>
        <tr>
          <td><code>@unique</code></td>
          <td>单字段唯一约束</td>
          <td><code>code String @unique</code></td>
        </tr>
        <tr>
          <td><code>@default()</code></td>
          <td>默认值：字面量 / <code>autoincrement()</code> / <code>now()</code> / <code>uuid()</code> / <code>cuid()</code></td>
          <td><code>createdAt DateTime @default(now())</code></td>
        </tr>
        <tr>
          <td><code>@updatedAt</code></td>
          <td>记录更新时自动写入当前时间</td>
          <td><code>updatedAt DateTime @updatedAt</code></td>
        </tr>
        <tr>
          <td><code>@map("col")</code></td>
          <td>TS 小驼峰字段映射到数据库下划线列名</td>
          <td><code>createdAt DateTime @map("created_at")</code></td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-relation">关联（@relation）与枚举（enum）</h3>
    <p>
      外键所在一侧声明 <code>@relation(fields, references)</code>；另一侧声明反向关联字段。<code>onDelete</code> 常用 <code>Cascade</code>（级联删除）或 <code>SetNull</code>。
    </p>
    <pre><code>enum Role {
  USER
  ADMIN
}

model User {
  id        Int        @id @default(autoincrement())
  role      Role       @default(USER)
  shortUrls ShortUrl[]                         // 一对多（1 侧）
}

model ShortUrl {
  id     Int  @id @default(autoincrement())
  userId Int                                   // 实际外键列
  user   User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])                            // 外键通常建议建索引
}</code></pre>

    <h3 id="s-model-attrs">模型级约束与映射（@@）</h3>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">属性</th>
          <th>作用与注意点</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>@@id([a, b])</code></td>
          <td>联合主键，常用于多对多中间表</td>
        </tr>
        <tr>
          <td><code>@@unique([a, b])</code></td>
          <td>联合唯一约束（单列可重复，组合不可重复；可传 <code>name: "..."</code> 命名）</td>
        </tr>
        <tr>
          <td><code>@@index([a, b])</code></td>
          <td>普通索引或联合索引，加速查询，允许重复值</td>
        </tr>
        <tr>
          <td><code>@@map("table")</code></td>
          <td>将模型名映射到数据库实际表名（如 <code>User</code> → <code>users</code>）</td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-example">完整模型示例</h3>
    <pre><code>enum UserStatus {
  ACTIVE
  DISABLED
}

model User {
  id        Int        @id @default(autoincrement())
  email     String     @unique
  name      String
  nickname  String?
  status    UserStatus @default(ACTIVE)
  createdAt DateTime   @default(now()) @map("created_at")
  updatedAt DateTime   @updatedAt      @map("updated_at")

  @@index([status])
  @@map("users")
}</code></pre>

    <p class="ref-footer">Prisma Schema · Quick Reference</p>
  </div>
</template>