#!/bin/bash

# Seedance2 Chrome 插件打包脚本
# 用于创建可分发的插件包

set -e

echo "🎬 开始打包 Seedance2 去水印 Chrome 插件..."

# 定义变量
PLUGIN_NAME="seedance2-watermark-remover"
VERSION="1.0.0"
BUILD_DIR="build"
DIST_DIR="dist"

# 清理旧的构建文件
echo "🧹 清理旧文件..."
rm -rf "$BUILD_DIR"
rm -rf "$DIST_DIR"

# 创建构建目录
mkdir -p "$BUILD_DIR"
mkdir -p "$DIST_DIR"

# 复制插件文件
echo "📁 复制插件文件..."
cp manifest.json "$BUILD_DIR/"
cp content.js "$BUILD_DIR/"
cp background.js "$BUILD_DIR/"
cp popup.html "$BUILD_DIR/"
cp popup.js "$BUILD_DIR/"
cp styles.css "$BUILD_DIR/"
cp README.md "$BUILD_DIR/"
cp INSTALL.md "$BUILD_DIR/"

# 复制图标文件夹
if [ -d "icons" ]; then
    cp -r icons "$BUILD_DIR/"
else
    echo "⚠️  警告: 未找到图标文件夹，请手动添加图标"
    mkdir -p "$BUILD_DIR/icons"
    echo "请在 $BUILD_DIR/icons/ 目录中添加以下图标文件:" > "$BUILD_DIR/icons/MISSING.txt"
    echo "- icon16.png (16x16)" >> "$BUILD_DIR/icons/MISSING.txt"
    echo "- icon48.png (48x48)" >> "$BUILD_DIR/icons/MISSING.txt"
    echo "- icon128.png (128x128)" >> "$BUILD_DIR/icons/MISSING.txt"
fi

# 创建压缩包
echo "📦 创建分发包..."
cd "$BUILD_DIR"
zip -r "../$DIST_DIR/${PLUGIN_NAME}-v${VERSION}.zip" .
cd ..

# 创建开发版本（未压缩）
echo "🔧 创建开发版本..."
cp -r "$BUILD_DIR" "$DIST_DIR/${PLUGIN_NAME}-dev"

# 生成安装说明
cat > "$DIST_DIR/安装说明.txt" << EOF
Seedance2 去水印 Chrome 插件 v${VERSION}
==========================================

安装方法：

方法一：开发者模式安装（推荐）
1. 解压 ${PLUGIN_NAME}-v${VERSION}.zip
2. 打开 Chrome 浏览器
3. 访问 chrome://extensions/
4. 开启"开发者模式"
5. 点击"加载已解压的扩展程序"
6. 选择解压后的文件夹

方法二：直接使用开发版本
1. 打开 Chrome 浏览器
2. 访问 chrome://extensions/
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择 ${PLUGIN_NAME}-dev 文件夹

使用方法：
1. 访问 https://jimeng.jianying.com/
2. 在视频/图片上会出现"无水印下载"按钮
3. 点击按钮即可下载

注意事项：
- 仅支持即梦 AI 平台
- 请遵守相关法律法规
- 仅供学习研究使用

技术支持：
- 查看 README.md 了解详细信息
- 查看 INSTALL.md 了解安装指南
EOF

# 显示构建结果
echo ""
echo "✅ 打包完成！"
echo ""
echo "📦 生成的文件："
echo "   - $DIST_DIR/${PLUGIN_NAME}-v${VERSION}.zip (分发版本)"
echo "   - $DIST_DIR/${PLUGIN_NAME}-dev/ (开发版本)"
echo "   - $DIST_DIR/安装说明.txt (安装指南)"
echo ""
echo "📊 文件大小："
du -sh "$DIST_DIR"/*
echo ""
echo "🚀 现在可以分发插件了！"

# 检查图标文件
if [ ! -f "$BUILD_DIR/icons/icon16.png" ]; then
    echo ""
    echo "⚠️  重要提醒："
    echo "   请在分发前添加图标文件到 icons/ 目录"
    echo "   需要的文件："
    echo "   - icon16.png (16x16 像素)"
    echo "   - icon48.png (48x48 像素)"  
    echo "   - icon128.png (128x128 像素)"
fi