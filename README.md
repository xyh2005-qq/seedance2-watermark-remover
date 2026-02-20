# 🎬 Seedance2 去水印 Chrome 插件

专门针对即梦 AI (jimeng.jianying.com) 的无水印下载工具，一键获取高质量原始视频和图片。

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## ✨ 功能特点

- 🎯 **专门优化** - 专为即梦 AI 平台设计
- 🚀 **一键下载** - 在媒体内容上直接添加下载按钮
- 🔍 **智能检测** - 自动识别页面中的视频和图片
- 💾 **原始质量** - 获取无水印的高质量原始文件
- 🎨 **优雅界面** - 现代化设计，不影响原页面布局
- 🛡️ **安全可靠** - 本地处理，保护用户隐私

## 🚀 快速开始

### 安装方法

1. **下载插件**
   ```bash
   git clone https://github.com/your-username/seedance2-watermark-remover.git
   cd seedance2-watermark-remover
   ```

2. **安装到 Chrome**
   - 打开 Chrome 浏览器
   - 访问 `chrome://extensions/`
   - 开启右上角的"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择项目文件夹

3. **开始使用**
   - 访问 [即梦 AI](https://jimeng.jianying.com/)
   - 在视频/图片上会出现"无水印下载"按钮
   - 点击按钮即可下载

## 📸 界面预览

### 下载按钮
- 渐变紫蓝色设计
- 悬停动画效果
- 实时状态反馈

### 插件弹窗
- 实时状态显示
- 检测内容统计
- 功能设置选项

## 🛠️ 技术架构

### 核心技术
- **Manifest V3** - 最新 Chrome 扩展规范
- **内容脚本** - 页面内容检测和按钮注入
- **后台服务** - 网络请求处理和文件下载
- **弹窗界面** - 用户交互和状态显示

### 文件结构
```
seedance2-watermark-remover/
├── manifest.json           # 插件配置
├── content.js             # 内容脚本
├── background.js          # 后台服务
├── popup.html            # 弹窗界面
├── popup.js              # 弹窗逻辑
├── styles.css            # 样式文件
├── icons/                # 图标资源
├── README.md             # 项目说明
├── INSTALL.md            # 安装指南
└── build.sh              # 打包脚本
```

## 🎯 工作原理

1. **智能检测** - 自动识别即梦页面的媒体内容
2. **按钮注入** - 在合适位置添加下载按钮
3. **URL 分析** - 多策略获取原始无水印文件链接
4. **文件下载** - 使用浏览器原生 API 下载文件

## 📋 系统要求

### 浏览器支持
- ✅ Chrome 88+
- ✅ Edge 88+ (Chromium)
- ✅ Opera 74+
- ❌ Firefox (不同架构)

### 操作系统
- ✅ Windows 10/11
- ✅ macOS 10.14+
- ✅ Linux (Ubuntu 18.04+)
- ✅ Chrome OS

## 🔧 开发指南

### 本地开发
```bash
# 克隆项目
git clone https://github.com/your-username/seedance2-watermark-remover.git
cd seedance2-watermark-remover

# 在 Chrome 中加载
# 1. 访问 chrome://extensions/
# 2. 开启开发者模式
# 3. 加载已解压的扩展程序
```

### 打包发布
```bash
# 运行打包脚本
./build.sh

# 生成的文件
# - dist/seedance2-watermark-remover-v1.0.0.zip (分发版本)
# - dist/seedance2-watermark-remover-dev/ (开发版本)
```

## 🔒 隐私和安全

### 数据处理
- ✅ **本地处理** - 所有操作都在本地进行
- ✅ **无数据收集** - 不收集任何用户数据
- ✅ **权限最小化** - 只请求必要的浏览器权限
- ✅ **开源透明** - 所有代码公开可审查

### 权限说明
- `activeTab` - 访问当前活动标签页
- `storage` - 保存插件设置
- `jimeng.jianying.com` - 只在即梦网站工作

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📝 更新日志

### v1.0.0 (2024-02-20)
- 🎉 首次发布
- ✨ 智能媒体内容检测
- 🚀 一键无水印下载
- 🎨 现代化用户界面
- 🛡️ 安全可靠的本地处理

## ⚠️ 免责声明

- 本插件仅供学习和研究使用
- 请遵守即梦 AI 平台的使用条款
- 不得用于商业用途或侵犯版权
- 使用本插件产生的任何后果由用户自行承担

## 📞 支持

- 🐛 [报告问题](https://github.com/your-username/seedance2-watermark-remover/issues)
- 💡 [功能建议](https://github.com/your-username/seedance2-watermark-remover/issues)
- 📖 [查看文档](./INSTALL.md)

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**

Made with ❤️ for Seedance2 users