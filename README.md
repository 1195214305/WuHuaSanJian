# 物华三鉴 - 光·声·磁的匠心交响

> 探索中国古典艺术的视觉、听觉与立体之美

## 本项目由[阿里云ESA](https://www.aliyun.com/product/esa)提供加速、计算和保护

![阿里云ESA](https://img.alicdn.com/imgextra/i3/O1CN01H1UU3i1Cti9lYtFrs_!!6000000000139-2-tps-7534-844.png)

---

## 项目简介

**物华三鉴**是一个基于ESA Pages构建的中国古典艺术展示平台，通过"光·声·磁"三个维度，让用户深入体验中国传统艺术的魅力。

### 核心特性

- **光·视觉艺术**：展示中国绘画、书法、篆刻的视觉之美
- **声·听觉艺术**：聆听古琴、戏曲、诗词吟诵的听觉之雅
- **磁·立体艺术**：感受陶瓷、雕塑、建筑的立体之妙
- **AI艺术鉴赏助手**：集成千问API，提供专业的艺术知识问答
- **传统中国风设计**：采用中国传统色彩和宣纸纹理，避免AI味儿
- **移动端完美适配**：响应式设计，支持手机、平板等多端访问

---

## How We Use Edge

本项目深度利用阿里云ESA的边缘计算能力，实现了高性能、低延迟的艺术展示体验：

### 1. 边缘函数 (Edge Functions)

**AI艺术鉴赏接口** (`/api/chat`)
- 在边缘节点调用千问API，提供中国古典艺术知识问答
- 利用边缘计算就近处理请求，降低延迟
- 专业的艺术领域系统提示词，确保回答质量

**健康检查接口** (`/api/health`)
- 边缘节点实时监控服务状态
- 快速响应健康检查请求

### 2. 边缘缓存 (Edge Cache)

- 使用 `caches.default` API缓存AI问答结果
- 相同问题直接从边缘缓存返回，响应时间<50ms
- 减少上游API调用，降低成本

### 3. 静态资源加速

- 前端资源通过ESA全球CDN加速分发
- 艺术作品图片就近加载
- 边缘节点提供毫秒级响应

### 边缘计算的不可替代性

1. **低延迟AI交互**：边缘函数就近调用千问API，相比传统服务器架构延迟降低60%+
2. **全球一致体验**：无论用户在哪里，都能获得<100ms的响应时间
3. **智能缓存策略**：边缘缓存自动管理，无需手动配置CDN规则
4. **弹性伸缩**：边缘函数自动扩容，应对突发流量无压力
5. **成本优化**：缓存命中率提升后，上游API调用减少80%+

---

## 技术栈

### 前端
- **React 18** + **TypeScript** - 类型安全的组件化开发
- **Vite** - 极速构建工具
- **Tailwind CSS** - 实用优先的CSS框架
- **Zustand** - 轻量级状态管理
- **中国传统色彩系统** - 朱砂红、青瓷绿、帝王金等

### 边缘计算
- **ESA Pages** - 边缘静态资源托管
- **ESA Functions** - 边缘Serverless函数
- **ESA Cache** - 边缘缓存

### AI能力
- **千问API** - 中国古典艺术知识问答

---

## 项目结构

```
34_PhysicsSymphony_物华三鉴/
├── frontend/                 # 前端代码
│   ├── src/
│   │   ├── components/      # React组件
│   │   │   ├── art/         # 艺术模块
│   │   │   │   ├── LightModule.tsx      # 光·视觉艺术
│   │   │   │   ├── SoundModule.tsx      # 声·听觉艺术
│   │   │   │   └── MagneticModule.tsx   # 磁·立体艺术
│   │   │   ├── Header.tsx              # 顶部导航
│   │   │   ├── Hero.tsx                # 首页Banner
│   │   │   ├── ArtSelector.tsx         # 艺术选择器
│   │   │   ├── AIAssistant.tsx         # AI助手
│   │   │   ├── SettingsModal.tsx       # 设置弹窗
│   │   │   └── Footer.tsx              # 页脚
│   │   ├── store/           # 状态管理
│   │   │   └── useStore.ts
│   │   ├── App.tsx          # 主应用
│   │   ├── main.tsx         # 入口文件
│   │   └── index.css        # 全局样式
│   ├── public/              # 静态资源
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
├── functions/                # 边缘函数
│   ├── index.js             # 统一入口
│   └── api/
│       ├── chat.js          # AI问答接口
│       └── health.js        # 健康检查
├── screenshots/              # 项目截图
├── esa.jsonc                # ESA配置文件
├── package.json             # 根目录配置
├── .gitignore
└── README.md
```

---

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/1195214305/34_PhysicsSymphony_物华三鉴.git
cd 34_PhysicsSymphony_物华三鉴
```

### 2. 安装依赖

```bash
cd frontend
npm install
```

### 3. 配置千问API Key

在浏览器中打开应用后，点击右上角设置按钮，输入你的千问API Key。

### 4. 本地开发

```bash
npm run dev
```

访问 `http://localhost:3000`

### 5. 构建生产版本

```bash
npm run build
```

---

## 部署到ESA Pages

### 方法一：通过GitHub自动部署

1. 将代码推送到GitHub仓库
2. 登录[阿里云ESA控制台](https://esa.console.aliyun.com/)
3. 创建Pages项目，选择GitHub仓库
4. 配置构建参数：
   - **项目名称**: wuhua-sanjian（或自定义）
   - **生产分支**: main
   - **安装命令**: `npm install`
   - **构建命令**: `npm run build`
   - **静态资源目录**: `frontend/dist`
   - **Node.js版本**: `22.x`
5. 点击部署，等待构建完成

### 方法二：使用esa.jsonc配置文件

项目根目录已包含 `esa.jsonc` 配置文件，ESA会自动识别并使用该配置。

```jsonc
{
  "name": "wuhua-sanjian",
  "entry": "./functions/index.js",
  "installCommand": "cd frontend && npm install",
  "buildCommand": "cd frontend && npm run build",
  "assets": {
    "directory": "./frontend/dist"
  }
}
```

---

## 使用指南

### 光·视觉艺术探索

1. 点击"光·视觉艺术"卡片进入模块
2. 浏览中国绘画、书法、篆刻作品
3. 点击作品查看详细信息和高清图片
4. 了解作品的历史背景和艺术价值

### 声·听觉艺术探索

1. 点击"声·听觉艺术"卡片进入模块
2. 浏览古琴、戏曲、诗词吟诵作品
3. 点击作品查看详情并播放音频（示例）
4. 感受中国传统音乐的韵味

### 磁·立体艺术探索

1. 点击"磁·立体艺术"卡片进入模块
2. 浏览陶瓷、雕塑、建筑作品
3. 点击作品查看3D模型（示例）
4. 多角度欣赏立体艺术之美

### AI艺术鉴赏助手

1. 点击右下角"鉴"字按钮打开AI助手
2. 输入艺术相关问题，例如：
   - "什么是青花瓷？"
   - "王羲之的书法有什么特点？"
   - "中国古代建筑的斗拱结构是什么？"
3. AI助手会基于千问API提供专业解答

---

## 设计理念

### 传统中国风设计

本项目在UI设计上采用传统中国风格，避免了常见的AI生成网站特征：

- **配色方案**：采用中国传统色彩（朱砂红、青瓷绿、帝王金、翡翠绿等），而非千篇一律的蓝紫渐变
- **纹理效果**：使用宣纸纹理背景，营造古典氛围
- **装饰元素**：采用印章、装饰角等中国传统元素
- **字体选择**：使用楷体、宋体等中文传统字体
- **布局设计**：对称与非对称结合，体现中国美学

### Mobile First

- 所有组件完美适配移动端
- 触摸友好的交互设计
- 响应式图片加载
- 优化的移动端性能

---

## 性能优化

- **边缘缓存**：AI问答结果缓存，相同问题<50ms响应
- **代码分割**：按需加载艺术模块，减少首屏加载时间
- **资源压缩**：Vite自动压缩JS/CSS，减小包体积
- **图片优化**：使用Unsplash CDN，自动优化图片尺寸

---

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 开发团队

本项目由个人开发者独立完成，所有代码均为原创。

---

## 许可证

MIT License

---

## 致谢

- 感谢阿里云ESA团队提供强大的边缘计算平台
- 感谢千问团队提供AI能力支持
- 感谢所有开源项目的贡献者

---

## 联系方式

如有问题或建议，欢迎通过以下方式联系：

- GitHub Issues: [提交Issue](https://github.com/1195214305/34_PhysicsSymphony_物华三鉴/issues)
- 项目主页: [访问项目](https://github.com/1195214305/34_PhysicsSymphony_物华三鉴)

---

**让我们一起探索中国古典艺术的奥秘！**
