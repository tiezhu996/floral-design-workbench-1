# 花艺设计工作台

为花艺师和花卉爱好者提供的可视化花束/花篮设计方案编辑器

## 项目简介

花艺设计工作台是一个基于 Web 的花艺设计在线工具，提供拖拽式花材选择、智能配色方案生成、设计模板套用、成本估算和设计导出功能。无需安装任何软件，打开浏览器即可开始创作。

## 主要功能

- **画布设计编辑器**：基于 Fabric.js 的可视化编辑器，支持拖拽、旋转、缩放、调整层级，支持撤销/重做
- **花材素材库**：提供玫瑰、百合、满天星、尤加利叶等多种花材，支持按颜色、类型筛选
- **配色方案生成器**：选择主色调后自动生成互补色、类似色、对比色等专业配色方案
- **设计模板库**：圆形花束、手捧花、花篮、花盒、桌花等预设模板，一键套用
- **设计预览与导出**：全屏预览设计效果，支持切换背景色，可导出为 PNG 图片或 PDF 文件
- **设计版本管理**：本地保存多个设计版本（IndexedDB），支持重命名、删除和恢复
- **花材成本估算**：自动统计花材数量，实时计算总成本，支持自定义单价
- **快捷键与标尺**：支持 Ctrl+Z 撤销、Ctrl+S 保存、Delete 删除等快捷键，画布支持显示标尺和网格

## 快速启动

### Docker Compose 一键部署（推荐）

```bash
# 复制环境变量配置文件
cp .env.example .env

# 启动服务
docker compose up -d
```

启动后访问：http://localhost:8106

### 本地开发方式

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

启动后访问：http://localhost:5173

## 访问地址

| 环境 | 地址 |
|------|------|
| Docker 部署 | http://localhost:8106 |
| 本地开发 | http://localhost:5173 |

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | React | 18.x |
| 语言 | TypeScript | 5.x |
| 样式 | Tailwind CSS | 3.x |
| 构建工具 | Vite | 5.x |
| 状态管理 | Zustand | 4.x |
| 画布引擎 | Fabric.js | 5.x |
| 路由 | React Router | 6.x |
| 数据存储 | IndexedDB (idb) | 8.x |
| 图片导出 | html2canvas | 1.x |
| PDF 导出 | jsPDF | 2.x |
| 图标库 | Lucide React | 0.x |

## 项目目录结构

```
.
├── README.md              # 项目说明文档
├── .env.example           # 环境变量示例文件
├── docker-compose.yml     # Docker Compose 配置
└── frontend/              # 前端项目
    ├── Dockerfile         # Docker 镜像构建配置
    ├── nginx.conf         # Nginx 配置
    ├── package.json       # 项目依赖配置
    ├── tsconfig.json      # TypeScript 配置
    ├── vite.config.ts     # Vite 构建配置
    ├── tailwind.config.js # Tailwind CSS 配置
    ├── index.html         # HTML 入口
    └── src/
        ├── main.tsx       # 应用入口
        ├── App.tsx        # 根组件
        ├── index.css      # 全局样式
        ├── types/         # TypeScript 类型定义
        │   └── index.ts
        ├── mock/          # Mock 数据
        │   ├── flowers.ts      # 花材素材数据
        │   ├── templates.ts    # 设计模板数据
        │   └── colorSchemes.ts # 配色方案生成
        ├── store/         # Zustand 状态管理
        │   ├── canvasStore.ts  # 画布状态
        │   └── versionStore.ts # 版本管理状态
        ├── components/    # 组件目录
        │   ├── CanvasEditor.tsx    # 画布编辑器
        │   ├── MaterialLibrary.tsx # 花材素材库
        │   ├── ColorSchemePanel.tsx # 配色方案面板
        │   ├── TemplateLibrary.tsx # 模板库
        │   ├── Toolbar.tsx         # 工具栏
        │   ├── PropertyPanel.tsx   # 属性面板
        │   ├── CostPanel.tsx       # 成本估算面板
        │   ├── VersionPanel.tsx    # 版本管理面板
        │   ├── ExportModal.tsx     # 导出弹窗
        │   └── PreviewModal.tsx    # 预览弹窗
        └── pages/         # 页面组件
            ├── Home.tsx   # 首页
            └── Editor.tsx # 编辑器页面
```

## 环境变量说明

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `VITE_API_BASE_URL` | API 基础地址（Mock 项目可忽略） | `/api` |
| `VITE_APP_TITLE` | 应用标题 | `花艺设计工作台` |
| `VITE_APP_DESCRIPTION` | 应用描述 | 花艺设计方案编辑器 |
| `NODE_ENV` | 运行模式 | `development` |

## Docker 部署说明

### 端口映射

- 主机端口：`8106`
- 容器端口：`80`

### 容器管理

```bash
# 启动服务
docker compose up -d

# 查看日志
docker compose logs -f

# 停止服务
docker compose down

# 重新构建并启动
docker compose up -d --build
```

### 镜像说明

本项目使用多阶段构建：
1. **构建阶段**：使用 `node:20-alpine` 安装依赖并构建静态资源
2. **运行阶段**：使用 `nginx:alpine` 托管静态文件

Nginx 配置已处理：
- SPA 路由支持（刷新页面不 404）
- 静态资源缓存（30 天）
- Gzip 压缩
- 安全响应头

## 快捷键说明

| 快捷键 | 功能 |
|--------|------|
| `Ctrl + Z` | 撤销 |
| `Ctrl + Shift + Z` / `Ctrl + Y` | 重做 |
| `Ctrl + S` | 保存设计（打开版本管理） |
| `Ctrl + E` | 导出设计 |
| `Delete` / `Backspace` | 删除选中元素 |

## 常见问题

### 1. Docker 构建失败

检查是否已安装 Docker 和 Docker Compose：
```bash
docker --version
docker compose version
```

### 2. 端口被占用

修改 `docker-compose.yml` 中的端口映射：
```yaml
ports:
  - "8107:80"  # 改为其他端口
```

### 3. 设计数据丢失

本项目使用 IndexedDB 本地存储，数据保存在浏览器中。清除浏览器数据会导致设计丢失。建议定期导出设计文件备份。

### 4. 花材素材显示异常

确保 SVG 素材文件格式正确，本项目使用内嵌 SVG 字符串，无需额外资源文件。

### 5. PDF 导出乱码

jsPDF 默认不支持中文字体，导出的 PDF 中文字符可能显示为空白。如需完整中文支持，需要额外配置中文字体。

## License

MIT License

Copyright (c) 2024 花艺设计工作台

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
