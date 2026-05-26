# 极简高级风个人博客主页 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[单页应用]
    B --> C[HTML结构层]
    B --> D[CSS样式层]
    B --> E[JavaScript交互层]
    C --> F[语义化HTML5标签]
    D --> G[CSS变量主题系统]
    D --> H[响应式布局]
    E --> I[轮播模块]
    E --> J[主题切换]
    E --> J2[搜索过滤]
    E --> J3[动画控制]
    G --> K[localStorage持久化]
```

## 2. 技术选型

| 层级 | 技术 | 说明 |
|------|------|------|
| 结构层 | HTML5 | 语义化标签，SEO友好 |
| 表现层 | CSS3 | CSS变量、Grid、Flexbox、动画 |
| 交互层 | Vanilla JS | 原生JavaScript，无框架依赖 |
| 字体 | Google Fonts | Noto Serif SC + Noto Sans SC |
| 图标 | Lucide Icons | CDN引入，线性图标 |

## 3. 目录结构

```
/workspace/
├── index.html          # 主页面
├── css/
│   └── style.css       # 所有样式
├── js/
│   └── main.js         # 所有交互逻辑
├── images/             # 图片资源（占位）
└── .trae/
    └── documents/
        ├── PRD.md
        └── ARCHITECTURE.md
```

## 4. 页面结构

```mermaid
graph TD
    A[body] --> B[header.navbar]
    A --> C[main.container]
    A --> D[footer.footer]
    C --> E[section.hero-carousel]
    C --> F[div.content-wrapper]
    F --> G[section.article-list]
    F --> H[aside.sidebar]
    G --> I[article.card × N]
    H --> J[widget.about]
    H --> K[widget.tags]
    H --> L[widget.popular]
    H --> M[widget.search]
```

## 5. CSS架构

### 5.1 CSS变量系统

```css
:root {
  /* 浅色模式 */
  --bg-primary: #fafafa;
  --bg-secondary: #ffffff;
  --text-primary: #1a1a2e;
  --text-secondary: #666666;
  --accent: #e94560;
  --border: #e5e5e5;
}

[data-theme="dark"] {
  /* 深色模式 */
  --bg-primary: #0f0f1a;
  --bg-secondary: #1a1a2e;
  --text-primary: #f5f5f5;
  --text-secondary: #a0a0a0;
  --accent: #e94560;
  --border: #2a2a3e;
}
```

### 5.2 动画系统

| 动画名称 | 用途 | 时长 | 缓动函数 |
|----------|------|------|----------|
| fadeInUp | 页面渐入 | 600ms | ease-out |
| slideIn | 导航动画 | 300ms | ease |
| scaleIn | 按钮点击 | 200ms | ease |
| carouselFade | 轮播切换 | 500ms | ease-in-out |

## 6. JavaScript模块

### 6.1 模块划分

| 模块 | 功能 | 关键函数 |
|------|------|----------|
| ThemeModule | 主题切换 | initTheme(), toggleTheme() |
| CarouselModule | 轮播控制 | initCarousel(), nextSlide(), prevSlide() |
| SearchModule | 搜索过滤 | initSearch(), filterArticles() |
| AnimationModule | 动画控制 | initAnimations(), observeElements() |

### 6.2 事件监听

- DOMContentLoaded：初始化页面
- click：导航、按钮交互
- input：搜索框输入
- scroll：滚动监听（导航栏变化）

## 7. 数据模拟

文章数据使用JavaScript数组模拟：

```javascript
const articles = [
  {
    id: 1,
    title: "文章标题",
    category: "技术",
    date: "2024-01-15",
    views: 1234,
    summary: "文章简介...",
    image: "placeholder.jpg"
  }
];
```

## 8. 性能优化

| 优化项 | 实现方式 |
|--------|----------|
| 字体加载 | display=swap，避免阻塞 |
| 图片懒加载 | loading="lazy" |
| CSS动画 | 使用transform/opacity，避免重排 |
| 首屏渲染 | critical CSS内联 |
| 主题切换 | CSS变量，无需重载 |
