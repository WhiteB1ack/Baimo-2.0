<template>
  <div id="leftsplit-right" class="ref-page">
    <h1>Fastify + Vue 3 全栈实战任务书</h1>
    <p id="project-subtitle">2026 | Baimo</p>
    <p>
      继 URL Shortener 跑通基础全栈闭环后，本页记录后续 Fastify + Vue 3 全栈实战项目清单与技术路线，按技术复杂度递进整理，用于日常开发认领与复盘。
    </p>

    <p class="ref-index">
      Index :
      <a href="#s-stack">统一技术底座</a> |
      <a href="#s-stage1">安全与文件流</a> |
      <a href="#s-stage2">鉴权与检索统计</a> |
      <a href="#s-stage3">实时通信与网关</a> |
      <a href="#s-stage4">综合业务实战</a>
    </p>

    <h3 id="s-stack">统一技术底座</h3>
    <p>
      全系列项目统一采用前后端分离与端到端类型约束架构，数据库统一切换至 PostgreSQL 以覆盖并发锁、事务与 <code>JSONB</code> 等生产级特性。
    </p>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 110px;">分层</th>
          <th>技术栈</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>前端</td>
          <td><code>Vue 3</code> · <code>TypeScript</code> · <code>Vite</code></td>
        </tr>
        <tr>
          <td>后端</td>
          <td><code>Fastify</code> · <code>TypeScript</code> · <code>TypeBox</code> · <code>Prisma</code> · <code>PostgreSQL</code></td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-stage1">安全加密与文件流基础</h3>
    <p>
      聚焦浏览器端密码学、Fastify 流式上传、对象存储接入以及 PostgreSQL 并发原子扣减与生命周期清理。
    </p>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">项目名称</th>
          <th>项目内容</th>
          <th style="width: 245px;">核心技术</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>零知识加密「阅后即焚」分享箱</td>
          <td>输入敏感文本或代码，在浏览器本地加密后生成带密钥锚点（<code>#key</code>）的分享链接；对方查看指定次数或到期后内容自动物理销毁。</td>
          <td>Web Crypto API（<code>AES-GCM</code>）、TypeBox、PostgreSQL（并发原子扣减、定时物理清理任务）</td>
        </tr>
        <tr>
          <td>4位提取码文件快传</td>
          <td>类似超市寄存柜，上传文件或文本后生成 4 位数字取件码，另一台设备输入取件码即可下载，取完或超时后自动删除。</td>
          <td>Fastify 文件流（<code>@fastify/multipart</code>）、PostgreSQL（唯一取件码索引、生命周期过期清理）</td>
        </tr>
        <tr>
          <td>极简自用图床</td>
          <td>拖入本地截图后自动压缩体积并托管，生成可一键复制的 Markdown 图片链接，支持画廊分页浏览与容量统计。</td>
          <td>Fastify + <code>sharp</code> 图片压缩、对象存储（Cloudflare R2 / MinIO）、PostgreSQL（一对多关联、分页查询）</td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-stage2">鉴权、全文检索与周期计算</h3>
    <p>
      覆盖网页正文抽取、多对多标签建模、JWT 用户态鉴权及日期周期与聚合统计查询。
    </p>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">项目名称</th>
          <th>项目内容</th>
          <th style="width: 245px;">核心技术</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>稍后阅读剪藏箱</td>
          <td>丢入文章链接，后端自动抓取标题与纯净正文存入数据库，支持打标签分类、已读未读筛选与关键词搜索。</td>
          <td>网页正文提取、PostgreSQL（多对多标签关联、原生全文搜索 / <code>ILIKE</code> 检索）</td>
        </tr>
        <tr>
          <td>专属浏览器导航主页</td>
          <td>替代浏览器默认新标签页，跨设备同步常用网站书签，按分组整理并自动统计点击热度排序。</td>
          <td>Fastify + JWT 鉴权、PostgreSQL（一对多分组关联、点击计数自增排序）</td>
        </tr>
        <tr>
          <td>会员自动续费管家</td>
          <td>集中录入包月或包年会员及服务器订阅费用，自动计算月均与年均固定支出，临近扣费日前自动标红提醒。</td>
          <td>TypeBox、PostgreSQL（日期周期计算、数值聚合统计查询）</td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-stage3">协议网关、SSE 实时同步与调试靶场</h3>
    <p>
      深入 Fastify 请求生命周期 Hook、Raw Body 捕获、SSE 实时推流、接口限流及半结构化 <code>JSONB</code> 存储。
    </p>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">项目名称</th>
          <th>项目内容</th>
          <th style="width: 245px;">核心技术</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>临时一次性邮箱沙盒</td>
          <td>一键生成随机临时邮箱地址，自动接收发往该邮箱的邮件并正则高亮提取注册验证码，到期自动销毁。</td>
          <td>Fastify（Webhook / SMTP 收信解析）、PostgreSQL（级联过期删除、轮询状态同步）</td>
        </tr>
        <tr>
          <td>Webhook 调试与请求重放网关</td>
          <td>生成专属回调接收地址，实时捕获第三方发来的请求头与载荷，支持在控制台检查报文并一键重放至本地服务。</td>
          <td>SSE 客户端、Fastify（Raw Body 捕获 + SSE 实时推流）、PostgreSQL（<code>JSONB</code> 载荷存储与多表关联）</td>
        </tr>
        <tr>
          <td>Slido 极简实时互动与匿名 Q&amp;A 墙</td>
          <td>扫码进入房间匿名提问与点赞顶帖，大屏端实时同步并按点赞热度动态重新排序滚动展示。</td>
          <td>Fastify（Rate Limit 限流 + SSE 实时同步）、PostgreSQL（联合唯一索引防重复点赞）</td>
        </tr>
        <tr>
          <td>增强版 httpbin 调试靶场</td>
          <td>提供自定义 HTTP 状态码返回、模拟网络延迟、回显请求头与解析 JWT 信息的在线接口调试与构造沙盒。</td>
          <td>Fastify（自定义路由 Hook 与动态响应构造）、PostgreSQL（预设规则与快照存储）</td>
        </tr>
      </tbody>
    </table>

    <h3 id="s-stage4">综合业务实战</h3>
    <p>
      串联身份鉴权、对象存储、多条件复合检索、订单状态机与高并发事务锁控制。
    </p>
    <table class="ref-table">
      <thead>
        <tr>
          <th style="width: 175px;">项目名称</th>
          <th>项目内容</th>
          <th style="width: 245px;">核心技术</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>校园二手闲置交易与求购平台</td>
          <td>校内闲置物品图文发布、多条件筛选搜索、买家锁定交易防抢单冲突、商品公开留言板以及完成互评。</td>
          <td>Fastify + JWT 鉴权、对象存储、PostgreSQL（交易状态机、事务与行级锁/乐观锁防并发抢单、复合索引检索）</td>
        </tr>
      </tbody>
    </table>

    <p class="ref-footer">Baimo · 2026-11-30</p>
  </div>
</template>