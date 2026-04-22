# Design System Guide - Gentle Monster Style

## 0. Overview

**风格定位**: 极简奢华、干净利落、杂志感

**核心设计语言**:
- 黑白极简，无彩色强调
- 大量留白，内容聚焦
- 图片优先，文字极简
- 奢侈品牌调性，高冷艺术感

**使用场景**: 高端时尚电商、奢侈品牌官网

---

## 1. Design Principles

1. **极简主义**: 去除一切不必要的装饰，只保留核心元素
2. **图片至上**: 产品图占据最大视觉空间
3. **留白为王**: 充足的空间让内容呼吸
4. **黑白经典**: 黑白为主色，避免过多色彩干扰
5. **精致细节**: 边框、间距精确控制

---

## 2. Color Palette

### 完整原始色板

| 用途 | 色值 | 说明 |
|------|------|------|
| 主色 | #000000 | Logo、标题、按钮 |
| 背景 | #FFFFFF | 页面主背景 |
| 次要文字 | #333333 | 副标题、重要描述 |
| 辅助文字 | #666666 | 描述文字 |
| 边框 | #E5E5E5 | 分隔线、轻量边框 |
| 悬停背景 | #F5F5F5 | 卡片悬停态 |

### 语义颜色映射

```css
--color-brand-primary: #000000;
--color-surface-bg: #FFFFFF;
--color-text-primary: #000000;
--color-text-secondary: #333333;
--color-text-muted: #666666;
--color-border: #E5E5E5;
```

### 颜色使用规则

| ✅ 推荐 | ❌ 禁止 |
|--------|--------|
| 黑白配 | 过多彩色 |
| 纯白背景 | 深色背景（除特殊情况） |
| 灰色辅助 | 高饱和度颜色 |

---

## 3. Typography

### 字体家族
- **主字体**: ABCFavorit (自定义字体)
- **Fallback**: system-ui, -apple-system, Arial, sans-serif
- **字重**: 350 (Light) 为主

### 字阶表

| Token | Size | Weight | Line-height | 用途 |
|-------|------|--------|-------------|------|
| xs | 12px | 350 | 1.5 | 辅助说明、版权 |
| sm | 13px | 350 | 1.5 | 菜单项、次要文字 |
| md | 14px | 350 | 1.5 | 正文（少用） |
| lg | 16px | 400 | 1.5 | 按钮文字 |
| xl | 18px | 350 | 1.4 | 品牌标语 |
| 2xl | 24px | 400 | 1.3 | 区块标题 |
| 3xl | 32px | 400 | 1.2 | 页面标题 |
| 4xl | 48px | 400 | 1.1 | Hero 主标题 |

### 特殊排版规则
- **Letter-spacing**: 菜单项和 Logo 通常较宽 (0.1em - 0.2em)
- **Uppercase**: Logo 和部分标签使用大写
- **字重**: 主要使用 Light (350)，少量 Regular (400)

---

## 4. Spacing System

### 基础单位
基于 8px 体系

### 间距表

| Token | 数值 | 典型用途 |
|-------|------|----------|
| xs | 4px | 紧凑间距 |
| sm | 8px | 元素内间距 |
| md | 16px | 卡片内间距 |
| lg | 24px | 区块内间距 |
| xl | 32px | 区块间间距 |
| 2xl | 48px | 大区块间距 |
| 3xl | 64px | Section 间距 |
| 4xl | 96px | Hero 间距 |

### 容器宽度
- 最大宽度: 无固定限制，内容自适应
- 页面内边距: 40px (桌面端)
- 移动端内边距: 16-24px

---

## 5. Component Styles

### Navigation
- **高度**: 60-80px
- **Logo**: 居中，大号 Uppercase
- **菜单项**: 13px, font-weight 350
- **图标按钮**: 24x24px, 间距均匀

### Product Card
- **图片比例**: 4:5 或 1:1
- **图片圆角**: 0 或极小 (2-4px)
- **卡片间距**: 16-24px
- **品牌名**: 12px, uppercase
- **价格**: 12-13px, 右侧

### Buttons
- **Primary**: 黑色背景，白色文字
- **Secondary**: 透明背景，黑色边框
- **文字按钮**: 无边框，hover 下划线
- **高度**: 44-48px (触控友好)

---

## 6. Shadows & Elevation

| 层级 | CSS 值 | 用途 |
|------|--------|------|
| 无 | - | 默认平面效果 |
| subtle | 0 1px 2px rgba(0,0,0,0.05) | 微妙的层级 |
| medium | 0 4px 6px rgba(0,0,0,0.07) | 卡片悬停 |

GENTLE MONSTER 整体阴影使用较少，依赖边框和背景区分层级。

---

## 7. Animations & Transitions

### Duration
| 类型 | 时长 |
|------|------|
| Fast | 150ms |
| Normal | 300ms |
| Slow | 500ms |

### Easing
```css
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
--ease-enter: cubic-bezier(0, 0, 0.2, 1);
--ease-exit: cubic-bezier(0.4, 0, 1, 1);
```

### 具体动效
- **导航背景**: transparent → white, 200-300ms
- **悬停效果**: opacity 变化, 150-200ms
- **无复杂 JS 动效**: 主要依赖 CSS

---

## 8. Border Radius

| Token | 值 | 用途 |
|-------|-----|------|
| none | 0 | 产品图片、按钮 |
| sm | 2px | 极小圆角 |
| md | 4px | 输入框 |
| lg | 8px | 卡片 |

GENTLE MONSTER 大部分元素使用 0 圆角，极简风格。

---

## 9. Opacity & Transparency

| 状态 | 值 | 用途 |
|------|------|------|
| Disabled | 0.5 | 禁用状态 |
| Hover | 0.8 | 悬停状态 |
| Overlay | rgba(0,0,0,0.6) | 遮罩层 |

---

## 10. Responsive Design

### 断点

| 名称 | 宽度 | 设备 |
|------|------|------|
| mobile | < 768px | 手机 |
| tablet | 768px - 1024px | 平板 |
| desktop | > 1024px | 桌面 |

### 响应式规则
- 移动端: 单列布局，底部导航
- 平板: 2-3 列网格
- 桌面: 4+ 列网格
- 容器宽度随内容自适应

---

## 11. Common Patterns (Tailwind 参考)

### 高频 class 组合
```html
<!-- Navigation -->
<nav class="flex items-center justify-between h-16 px-6"></nav>

<!-- Product Grid -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"></div>

<!-- Product Card -->
<div class="group">
  <div class="aspect-[4/5] bg-gray-100"></div>
  <div class="mt-2 flex justify-between">
    <span class="text-xs uppercase">Brand</span>
    <span class="text-xs">$300</span>
  </div>
</div>

<!-- Button Primary -->
<button class="h-12 px-8 bg-black text-white text-sm"></button>

<!-- Button Secondary -->
<button class="h-12 px-8 border border-black text-sm"></button>
```
