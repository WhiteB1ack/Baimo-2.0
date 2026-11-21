<template>
  <div id="leftsplit-right">
    <h1>URL Shortener Fastify</h1>
    <p id="project-subtitle">2026 | Baimo</p>
    <p>该栏记录个人学习Fastify全栈开发起步的一个小案例</p>
    <br>

    <p>
      出于对Fastify 后端框架的兴趣以及后续ts全栈开发的铺垫, 在Gemini3的指导下开始动手从零搭建这套前后端分离的短链接服务
      整体难度不大, 基本的CURD即可, 主要难度在于新框架的门槛
    </p>

    <h3>项目源码</h3>
    <a href="https://github.com/WhiteB1ack/URL-Shortener-Fastify" target="_blank">
      <em>GitHub - WhiteB1ack/URL-Shortener-Fastify</em>
    </a>

    <h3>技术选型与项目架构</h3>
    <p>
      <em>后端：</em>Fastify · TypeScript · TypeBox · Prisma · SQLite<br>
      <em>前端：</em>Vue 3 · TypeScript · Vue Router · Vite · Axios
    </p>

    <pre><code>URL-Shortener-Fastify/
├── urlShortenerBackend/        # Fastify 后端服务
│   ├── prisma/                 # 数据库模型与迁移记录 (schema.prisma)
│   └── src/
│       ├── plugins/            # 数据库连接池等自定义插件 (prisma.ts)
│       ├── routes/             # 业务路由定义 (shortener.ts)
│       ├── schemas/            # TypeBox 请求/响应校验与类型推导
│       ├── app.ts              # Fastify 实例与插件注册
│       └── server.ts           # 服务启动入口
└── url-shortener-web/          # Vue 3 前端应用
    └── src/
        ├── api/                # Axios 实例封装与接口请求层
        ├── components/         # 表单、列表与统计面板组件
        ├── router/             # 页面视图路由配置
        ├── types/              # 与后端对齐的 TS 类型声明
        └── utils/              # 前置输入格式校验工具 (validator.ts)</code></pre>

    <h3>核心功能实现</h3>

    <h4><em>1. 双模式短链生成板</em></h4>
    <p>
      支持自动生成 6 位随机短码,也允许传入 4~12 位自定义标识码；借助 TypeBox 实现请求参数校验与高速响应序列化一体化,并在数据库层结合唯一约束捕获并发冲突(P2002)与系统保留字拦截
    </p>
    <img
      src="https://i0.hdslb.com/bfs/new_dyn/4652bb34448c0b57ff86a5a9dd93c126527650278.png"
      width="640"
      height="480"
      referrerpolicy="no-referrer"
    >

    <h4><em>2. 短链总览列表页</em></h4>
    <p>
      通过 Vue Router 划分独立列表视图,集中展示短码标识、原始长链接、访问计数、创建时间与直达短链,支持点击短码快速跳转查看对应的数据详情
    </p>
    <img
      src="https://i0.hdslb.com/bfs/new_dyn/18e4010b4d5fbef71e351dffc783c080527650278.png"
      width="640"
      height="480"
      referrerpolicy="no-referrer"
    >

    <h4><em>3. 302 重定向与实时统计看板</em></h4>
    <p>
      访问短链时执行 HTTP 302 高速跳转,同时以非阻塞异步方式累加点击量(clicks),避免数据库写入拖慢跳转响应；结果面板可实时追踪原始网址、累计点击次数与创建时间
    </p>
    <img
      src="https://i0.hdslb.com/bfs/new_dyn/6d001895df44a49b5b7b7dfc0d24a6f6527650278.png"
      width="640"
      height="480"
      referrerpolicy="no-referrer"
    >

    <h3>工程化踩坑与记录</h3>
    <p>
      开发过程中将数据库连接池封装为独立的 Fastify 插件,路由层与 Schema 校验层彻底解耦；期间也踩过 Prisma 版本迭代带来的客户端生成路径变更以及 Windows 终端代理配置等小坑,好在逐一排查跑通了完整的前后端联调闭环
    </p>

    <p>
      结后感, 这是第一次用 Fastify 完整串联起数据库设计、Schema 契约校验到 Vue 3 前端交互的微小全栈实践. 整体耗时小半周 虽然业务体量不大, 但插件化隔离与类型安全的开发体验让人印象深刻. 接下来准备巩固新框架内容, 其次制作一个基于capacitor ts全栈的自动连接校园网App, 
      再做一个打包学习通作业的App, 后续尝试接触大模型与Go(or Java).
    </p>

    <p>
      相关文章(筹备中) <br>
      <a href="http://localhost:5173/notes/Patterns/notes/Patterns/Fastify">Fastify</a><br>
      <a href="http://localhost:5173/notes/Patterns/notes/Patterns/Prisma">Prisma</a><br>
      <a href="http://localhost:5173/notes/Patterns/notes/Patterns/Typebox">Typebox</a><br>
      <a href="http://localhost:5173/notes/Patterns/notes/Patterns/Vue3">Vue3</a>
    </p>

    <p style="color: #bbb; font-size: 13px; text-align: right;">
      Baimo · 2026-11-22
    </p>
  </div>
</template>