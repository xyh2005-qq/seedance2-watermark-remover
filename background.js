// Seedance2 去水印助手 - 后台脚本
// 处理网络请求拦截和文件下载

class BackgroundService {
    constructor() {
        this.init();
    }

    init() {
        console.log('🚀 Seedance2 后台服务已启动');
        
        // 监听插件安装
        chrome.runtime.onInstalled.addListener((details) => {
            if (details.reason === 'install') {
                console.log('✅ Seedance2 去水印助手安装成功');
                this.showWelcomeNotification();
            }
        });

        // 监听来自内容脚本的消息
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            this.handleMessage(request, sender, sendResponse);
            return true; // 保持消息通道开放
        });

        // 监听网络请求 (可选功能)
        this.setupNetworkInterception();
    }

    // 显示欢迎通知
    showWelcomeNotification() {
        chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon48.png',
            title: 'Seedance2 去水印助手',
            message: '安装成功！现在可以在即梦页面一键下载无水印内容了。'
        });
    }

    // 处理消息
    async handleMessage(request, sender, sendResponse) {
        try {
            switch (request.action) {
                case 'downloadFile':
                    await this.handleDownloadRequest(request, sendResponse);
                    break;
                
                case 'getOriginalUrl':
                    await this.handleOriginalUrlRequest(request, sendResponse);
                    break;
                
                case 'checkPermissions':
                    await this.handlePermissionCheck(request, sendResponse);
                    break;
                
                default:
                    sendResponse({ success: false, error: 'Unknown action' });
            }
        } catch (error) {
            console.error('处理消息失败:', error);
            sendResponse({ success: false, error: error.message });
        }
    }

    // 处理下载请求
    async handleDownloadRequest(request, sendResponse) {
        try {
            const { url, filename } = request;
            
            // 使用 Chrome Downloads API
            const downloadId = await chrome.downloads.download({
                url: url,
                filename: filename,
                saveAs: false
            });

            sendResponse({ 
                success: true, 
                downloadId: downloadId,
                message: '下载已开始'
            });

        } catch (error) {
            console.error('下载失败:', error);
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
    }

    // 处理获取原始URL请求
    async handleOriginalUrlRequest(request, sendResponse) {
        try {
            const { mediaUrl } = request;
            const originalUrl = await this.findOriginalUrl(mediaUrl);
            
            sendResponse({ 
                success: true, 
                originalUrl: originalUrl 
            });

        } catch (error) {
            console.error('获取原始URL失败:', error);
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
    }

    // 检查权限
    async handlePermissionCheck(request, sendResponse) {
        try {
            const permissions = await chrome.permissions.getAll();
            sendResponse({ 
                success: true, 
                permissions: permissions 
            });
        } catch (error) {
            sendResponse({ 
                success: false, 
                error: error.message 
            });
        }
    }

    // 查找原始URL
    async findOriginalUrl(mediaUrl) {
        try {
            // 策略1: URL模式分析
            const cleanUrl = this.cleanWatermarkFromUrl(mediaUrl);
            
            if (cleanUrl !== mediaUrl) {
                // 验证清理后的URL
                const isValid = await this.validateUrl(cleanUrl);
                if (isValid) {
                    return cleanUrl;
                }
            }

            // 策略2: 尝试不同的URL变体
            const variants = this.generateUrlVariants(mediaUrl);
            
            for (const variant of variants) {
                const isValid = await this.validateUrl(variant);
                if (isValid) {
                    return variant;
                }
            }

            return null;
        } catch (error) {
            console.error('查找原始URL失败:', error);
            return null;
        }
    }

    // 清理URL中的水印标识
    cleanWatermarkFromUrl(url) {
        try {
            const urlObj = new URL(url);
            
            // 移除水印相关参数
            const watermarkParams = [
                'watermark', 'wm', 'mark', 'overlay', 
                'logo', 'brand', 'stamp', 'signature'
            ];
            
            watermarkParams.forEach(param => {
                urlObj.searchParams.delete(param);
            });

            // 替换路径中的水印标识
            let pathname = urlObj.pathname;
            const watermarkPatterns = [
                { pattern: /_wm(\.|$)/, replacement: '$1' },
                { pattern: /_watermark(\.|$)/, replacement: '$1' },
                { pattern: /watermark_/, replacement: '' },
                { pattern: /_marked(\.|$)/, replacement: '$1' },
                { pattern: /\/thumb\//, replacement: '/original/' },
                { pattern: /\/preview\//, replacement: '/source/' },
                { pattern: /\/compressed\//, replacement: '/raw/' }
            ];

            watermarkPatterns.forEach(({ pattern, replacement }) => {
                pathname = pathname.replace(pattern, replacement);
            });

            urlObj.pathname = pathname;
            return urlObj.toString();

        } catch (error) {
            console.error('清理URL失败:', error);
            return url;
        }
    }

    // 生成URL变体
    generateUrlVariants(originalUrl) {
        const variants = [];
        
        try {
            const urlObj = new URL(originalUrl);
            
            // 变体1: 替换域名子域
            const subdomainVariants = ['cdn', 'static', 'media', 'assets', 'raw'];
            subdomainVariants.forEach(subdomain => {
                const variant = new URL(originalUrl);
                variant.hostname = variant.hostname.replace(/^[^.]+/, subdomain);
                variants.push(variant.toString());
            });

            // 变体2: 替换文件扩展名
            const extensions = ['.mp4', '.mov', '.avi', '.jpg', '.png', '.webp'];
            extensions.forEach(ext => {
                const variant = originalUrl.replace(/\.[^.]+$/, ext);
                if (variant !== originalUrl) {
                    variants.push(variant);
                }
            });

            // 变体3: 添加质量参数
            const qualityParams = ['hd', 'original', 'source', 'raw'];
            qualityParams.forEach(quality => {
                const variant = new URL(originalUrl);
                variant.searchParams.set('quality', quality);
                variants.push(variant.toString());
            });

        } catch (error) {
            console.error('生成URL变体失败:', error);
        }

        return variants;
    }

    // 验证URL有效性
    async validateUrl(url) {
        try {
            const response = await fetch(url, { 
                method: 'HEAD',
                mode: 'no-cors'
            });
            return response.ok;
        } catch (error) {
            return false;
        }
    }

    // 设置网络拦截 (可选功能)
    setupNetworkInterception() {
        // 监听网络请求，寻找媒体文件
        if (chrome.webRequest) {
            chrome.webRequest.onBeforeRequest.addListener(
                (details) => {
                    // 检测媒体文件请求
                    if (this.isMediaRequest(details.url)) {
                        console.log('🎬 检测到媒体请求:', details.url);
                        // 可以在这里记录或处理媒体URL
                    }
                },
                {
                    urls: ["https://jimeng.jianying.com/*"],
                    types: ["xmlhttprequest", "media", "image"]
                }
            );
        }
    }

    // 检查是否为媒体请求
    isMediaRequest(url) {
        const mediaExtensions = ['.mp4', '.mov', '.avi', '.jpg', '.jpeg', '.png', '.webp', '.gif'];
        const mediaKeywords = ['video', 'image', 'media', 'asset'];
        
        const lowerUrl = url.toLowerCase();
        
        return mediaExtensions.some(ext => lowerUrl.includes(ext)) ||
               mediaKeywords.some(keyword => lowerUrl.includes(keyword));
    }
}

// 初始化后台服务
const backgroundService = new BackgroundService();