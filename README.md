# 校园健康打卡 - 标准 Vite 项目

这是从原离线网页文件重建的标准 Vue3 + Vite 项目。

## 启动方式

```bash
cd health-app
npm install        # 首次运行，安装依赖
npm run dev        # 启动开发服务器
```

启动后访问终端显示的地址（默认 http://localhost:5173）。

## 构建与预览

```bash
npm run build      # 构建生产版本，输出到 dist/
npm run preview    # 预览构建结果
```

## 演示账号

- 学生：`20230001` / `123456`
- 辅导员：`counselor` / `admin123`

## 项目结构

```
health-app/
├── index.html          # Vite HTML 入口
├── package.json        # 依赖与脚本配置
├── vite.config.js      # Vite 配置（Vue 运行时编译别名）
├── src/
│   ├── main.js         # 入口，导入 app.js
│   ├── app.js          # 应用全部逻辑（数据层 + 页面渲染 + 交互）
│   ├── styles.css      # 全局样式
│   └── App.vue         # 模板源文件（供参考）
└── node_modules/       # npm 安装的依赖
```

## 说明

- 数据仍存储在浏览器 localStorage，首次打开自动加载演示数据（8 用户 / 41 条打卡记录 / 3 个班级）。
- 与原离线版功能完全一致，只是改用 npm 管理的 Vue 和 Vite 开发服务器。
- 提交时若只需离线查看，仍可使用原 `校园健康打卡-附件.zip`；本项目用于展示"标准工程化开发"流程。
