# Components - Gentle Monster

## 1. Navigation (导航栏)

### 结构说明
- **类型**: Sticky 导航，滚动时固定在顶部
- **背景**: 透明 → 滚动后白色背景 + 底部细线

### 布局结构
```
[左侧菜单] [中央 Logo] [右侧功能图标]
```

### 导航内容
- **左侧**: 品牌菜单、商店、女款、男款、关于
- **中央**: GENTLE MONSTER Logo（大号，居中）
- **右侧**: 搜索、用户、购物袋

### 关键样式
- Logo: 黑色，无衬线，letter-spacing 宽
- 菜单项: 13px，font-weight 350，间距均匀
- 高度: 约 60-80px

### HTML 骨架
```html
<nav class="nav">
  <div class="nav-left">
    <a href="/">GENTLE MONSTER</a>
  </div>
  <div class="nav-center">
    <a href="/shop">Shop</a>
    <a href="/women">Women</a>
    <a href="/men">Men</a>
    <a href="/about">About</a>
  </div>
  <div class="nav-right">
    <button>Search</button>
    <button>User</button>
    <button>Cart</button>
  </div>
</nav>
```

---

## 2. Hero Section (首屏)

### 结构说明
- 全屏高度，包含品牌主视觉
- 背景为产品图或纯色

### 内容布局
- 垂直居中
- 少量文字 + CTA 按钮

### 关键样式
- 图片占据 60-70% 视口高度
- 文字区域留白充足
- 按钮样式简洁

### HTML 骨架
```html
<section class="hero">
  <div class="hero-content">
    <h1>品牌标语</h1>
    <a href="/shop" class="btn">Shop Now</a>
  </div>
</section>
```

---

## 3. Product Card (产品卡片)

### 结构说明
- 竖版图片 (4:5 或 1:1 比例)
- 图片下方显示品牌名 + 价格

### 状态
- **Default**: 纯图片 + 底部文字
- **Hover**: 可能有快速操作按钮出现

### 关键样式
- 图片: 圆角 0 或极小
- 品牌名: 12-13px
- 价格: 12-13px，右侧对齐
- 卡片间距: 16-24px

### HTML 骨架
```html
<div class="product-card">
  <div class="product-image">
    <img src="..." alt="...">
  </div>
  <div class="product-info">
    <span class="product-brand">GENTLE MONSTER</span>
    <span class="product-price">$300</span>
  </div>
</div>
```

---

## 4. Footer (页脚)

### 结构说明
- 多列布局，品牌信息 + 链接 + 社交媒体
- 背景与主区域一致

### 内容分区
- **Columns**: 商店、帮助、关于、社交
- **底部**: 版权信息、语言选择

### 关键样式
- 链接列表: 13px，间距宽松
- 社交图标: 纯色/黑白
- 版权: 12px

### HTML 骨架
```html
<footer>
  <div class="footer-columns">
    <div class="footer-col">
      <h4>Shop</h4>
      <a href="/all">All</a>
      <a href="/eyewear">Eyewear</a>
      <a href="/collabs">Collabs</a>
    </div>
    <div class="footer-col">
      <h4>About</h4>
      <a href="/about">About Us</a>
      <a href="/stores">Stores</a>
    </div>
    <div class="footer-col">
      <h4>Social</h4>
      <a href="/instagram">Instagram</a>
      <a href="/youtube">YouTube</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 GENTLE MONSTER</span>
  </div>
</footer>
```

---

## 5. Newsletter (邮件订阅)

### 结构说明
- 简洁的邮箱输入 + 订阅按钮
- 多为全宽布局

### 关键样式
- 输入框: 无边框，底部线条
- 按钮: 纯文字链接或实心按钮

### HTML 骨架
```html
<div class="newsletter">
  <span class="newsletter-title">Newsletter</span>
  <form>
    <input type="email" placeholder="Enter your email">
    <button type="submit">Subscribe</button>
  </form>
</div>
```

---

## 动效特征

### 导航
- 滚动时背景渐变: transparent → white
- 过渡时间: 约 200-300ms

### 产品卡片
- 图片悬停: 无明显放大或变换
- 可能有 quick-view 按钮淡入

### 页面过渡
- 未检测到复杂 JS 动效库
- 主要为 CSS 过渡
