// Seedance2 去水印助手 - 内容脚本
// 注入到即梦页面，添加下载按钮和处理逻辑

class Seedance2Remover {
    constructor() {
        this.downloadButtons = new Set();
        this.observer = null;
        this.init();
    }

    init() {
        console.log('🎬 Seedance2 去水印助手已启动');
        this.setupObserver();
        this.addDownloadButtons();
    }

    // 设置页面监听器
    setupObserver() {
        this.observer = new MutationObserver((mutations) => {
            let shouldUpdate = false;
            mutations.forEach((mutation) => {
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    shouldUpdate = true;
                }
            });
            
            if (shouldUpdate) {
                // 防抖处理
                clearTimeout(this.updateTimeout);
                this.updateTimeout = setTimeout(() => {
                    this.addDownloadButtons();
                }, 500);
            }
        });

        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // 添加下载按钮
    addDownloadButtons() {
        // 查找视频容器
        const videoContainers = this.findVideoContainers();
        videoContainers.forEach(container => {
            if (!this.hasDownloadButton(container)) {
                this.addDownloadButton(container);
            }
        });

        // 查找图片容器
        const imageContainers = this.findImageContainers();
        imageContainers.forEach(container => {
            if (!this.hasDownloadButton(container)) {
                this.addDownloadButton(container, 'image');
            }
        });
    }

    // 查找视频容器
    findVideoContainers() {
        const selectors = [
            'video[src]',
            '[class*=\"video\"] video',
            '[class*=\"player\"] video',
            '.video-container video',
            '[data-testid*=\"video\"]'
        ];

        const containers = [];
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(video => {
                const container = video.closest('[class*=\"container\"]') || 
                                video.closest('[class*=\"wrapper\"]') || 
                                video.parentElement;
                if (container && !containers.includes(container)) {
                    containers.push(container);
                }
            });
        });

        return containers;
    }

    // 查找图片容器
    findImageContainers() {
        const selectors = [
            'img[src*=\"jimeng\"]',
            '[class*=\"image\"] img',
            '.image-container img',
            '[data-testid*=\"image\"]'
        ];

        const containers = [];
        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(img => {
                // 过滤掉小图标和头像
                if (img.width > 200 && img.height > 200) {
                    const container = img.closest('[class*=\"container\"]') || 
                                    img.closest('[class*=\"wrapper\"]') || 
                                    img.parentElement;
                    if (container && !containers.includes(container)) {
                        containers.push(container);
                    }
                }
            });
        });

        return containers;
    }

    // 检查是否已有下载按钮
    hasDownloadButton(container) {
        return container.querySelector('.seedance2-download-btn') !== null;
    }

    // 添加下载按钮
    addDownloadButton(container, type = 'video') {
        const button = document.createElement('button');
        button.className = 'seedance2-download-btn';
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            无水印下载
        `;

        // 设置按钮样式和位置
        button.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            z-index: 9999;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            padding: 8px 12px;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        `;

        // 鼠标悬停效果
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
            button.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.6)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
        });

        // 点击事件
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.handleDownload(container, type, button);
        });

        // 确保容器有相对定位
        const containerStyle = window.getComputedStyle(container);
        if (containerStyle.position === 'static') {
            container.style.position = 'relative';
        }

        container.appendChild(button);
        this.downloadButtons.add(button);

        console.log(`✅ 已添加${type === 'video' ? '视频' : '图片'}下载按钮`);
    }

    // 处理下载
    async handleDownload(container, type, button) {
        const originalText = button.innerHTML;
        
        try {
            // 显示加载状态
            button.innerHTML = `
                <div class="loading-spinner"></div>
                处理中...
            `;
            button.disabled = true;

            let mediaUrl = null;
            let filename = 'seedance2_media';

            if (type === 'video') {
                const video = container.querySelector('video');
                if (video && video.src) {
                    mediaUrl = video.src;
                    filename = `seedance2_video_${Date.now()}.mp4`;
                }
            } else {
                const img = container.querySelector('img');
                if (img && img.src) {
                    mediaUrl = img.src;
                    filename = `seedance2_image_${Date.now()}.jpg`;
                }
            }

            if (!mediaUrl) {
                throw new Error('未找到媒体文件');
            }

            // 尝试获取原始无水印版本
            const originalUrl = await this.getOriginalUrl(mediaUrl);
            const finalUrl = originalUrl || mediaUrl;

            // 下载文件
            await this.downloadFile(finalUrl, filename);

            // 显示成功状态
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20,6 9,17 4,12"/>
                </svg>
                下载成功
            `;

            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);

        } catch (error) {
            console.error('下载失败:', error);
            
            // 显示错误状态
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                下载失败
            `;

            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);
        }
    }

    // 尝试获取原始无水印URL
    async getOriginalUrl(mediaUrl) {
        try {
            // 分析URL模式，尝试获取原始版本
            // 这里需要根据即梦的实际URL结构来调整
            
            // 方法1: 尝试移除水印参数
            const url = new URL(mediaUrl);
            const params = url.searchParams;
            
            // 移除可能的水印参数
            const watermarkParams = ['watermark', 'wm', 'mark', 'overlay'];
            watermarkParams.forEach(param => {
                if (params.has(param)) {
                    params.delete(param);
                }
            });

            // 方法2: 尝试替换URL中的水印标识
            let cleanUrl = url.toString();
            const watermarkPatterns = [
                /_wm\./g,
                /_watermark\./g,
                /watermark_/g,
                /_marked\./g
            ];

            watermarkPatterns.forEach(pattern => {
                cleanUrl = cleanUrl.replace(pattern, '.');
            });

            // 方法3: 尝试获取高质量版本
            cleanUrl = cleanUrl.replace(/\/thumb\//g, '/original/');
            cleanUrl = cleanUrl.replace(/\/preview\//g, '/source/');

            if (cleanUrl !== mediaUrl) {
                // 验证清理后的URL是否有效
                const response = await fetch(cleanUrl, { method: 'HEAD' });
                if (response.ok) {
                    console.log('✅ 找到原始无水印版本');
                    return cleanUrl;
                }
            }

            return null;
        } catch (error) {
            console.log('⚠️ 无法获取原始版本，使用当前版本');
            return null;
        }
    }

    // 下载文件
    async downloadFile(url, filename) {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            
            const downloadUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = filename;
            a.style.display = 'none';
            
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            
            // 清理URL对象
            setTimeout(() => {
                URL.revokeObjectURL(downloadUrl);
            }, 1000);

            console.log(`✅ 文件下载完成: ${filename}`);
        } catch (error) {
            throw new Error(`下载失败: ${error.message}`);
        }
    }

    // 清理资源
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        this.downloadButtons.forEach(button => {
            if (button.parentNode) {
                button.parentNode.removeChild(button);
            }
        });
        
        this.downloadButtons.clear();
    }
}

// 初始化
let seedance2Remover = null;

// 页面加载完成后启动
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        seedance2Remover = new Seedance2Remover();
    });
} else {
    seedance2Remover = new Seedance2Remover();
}

// 页面卸载时清理
window.addEventListener('beforeunload', () => {
    if (seedance2Remover) {
        seedance2Remover.destroy();
    }
});