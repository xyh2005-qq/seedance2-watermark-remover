# 图标文件说明

由于无法直接生成图片文件，这里提供图标的设计规范和创建方法。

## 图标规格

### 尺寸要求
- `icon16.png`: 16x16 像素 (工具栏小图标)
- `icon48.png`: 48x48 像素 (扩展管理页面)
- `icon128.png`: 128x128 像素 (Chrome 应用商店)

### 设计规范
- **主题**: 视频/电影相关
- **颜色**: 渐变紫蓝色 (#667eea 到 #764ba2)
- **风格**: 现代化、简洁
- **元素**: 
  - 视频播放图标 🎬
  - 下载箭头 ⬇️
  - 去水印概念 (可选)

### 设计建议
```
背景: 圆角矩形，渐变色
主图标: 白色视频/下载图标
效果: 轻微阴影，现代感
```

## 创建方法

### 方法一：在线工具
1. 使用 Canva、Figma 等设计工具
2. 创建对应尺寸的画布
3. 按照设计规范制作图标
4. 导出为 PNG 格式

### 方法二：代码生成
```html
<!-- 可以用 HTML Canvas 生成简单图标 -->
<canvas width="128" height="128" id="iconCanvas"></canvas>
<script>
const canvas = document.getElementById('iconCanvas');
const ctx = canvas.getContext('2d');

// 绘制渐变背景
const gradient = ctx.createLinearGradient(0, 0, 128, 128);
gradient.addColorStop(0, '#667eea');
gradient.addColorStop(1, '#764ba2');

ctx.fillStyle = gradient;
ctx.roundRect(8, 8, 112, 112, 16);
ctx.fill();

// 绘制视频图标
ctx.fillStyle = 'white';
ctx.font = '64px Arial';
ctx.textAlign = 'center';
ctx.fillText('🎬', 64, 80);
</script>
```

### 方法三：使用现有图标
可以从以下网站获取免费图标：
- [Heroicons](https://heroicons.com/)
- [Feather Icons](https://feathericons.com/)
- [Lucide](https://lucide.dev/)

## 临时解决方案

在没有图标文件的情况下，可以：

1. **使用 Emoji**: 在 manifest.json 中暂时注释掉图标配置
2. **文字图标**: 使用纯色背景 + 文字的简单图标
3. **默认图标**: Chrome 会使用默认的扩展图标

## 图标文件位置

创建好的图标文件应放置在：
```
seedance2-chrome-extension/
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
```