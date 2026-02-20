// Seedance2 去水印助手 - 弹窗脚本
// 处理插件弹窗的交互逻辑

class PopupManager {
    constructor() {
        this.currentTab = null;
        this.init();
    }

    async init() {
        console.log('🎬 弹窗管理器已启动');
        
        // 获取当前标签页
        await this.getCurrentTab();
        
        // 初始化UI
        this.initializeUI();
        
        // 绑定事件
        this.bindEvents();
        
        // 检查页面状态
        await this.checkPageStatus();
    }

    // 获取当前标签页
    async getCurrentTab() {
        try {
            const [tab] = await chrome.tabs.query({ 
                active: true, 
                currentWindow: true 
            });
            this.currentTab = tab;
        } catch (error) {
            console.error('获取当前标签页失败:', error);
        }
    }

    // 初始化UI
    initializeUI() {
        // 更新页面信息
        this.updatePageInfo();
        
        // 设置初始状态
        this.updateStatus('正常运行', true);
        this.updateDetectedContent(0);
    }

    // 绑定事件
    bindEvents() {
        // 刷新检测按钮
        const refreshBtn = document.getElementById('refreshBtn');
        refreshBtn?.addEventListener('click', () => {
            this.handleRefresh();
        });

        // 设置按钮
        const settingsBtn = document.getElementById('settingsBtn');
        settingsBtn?.addEventListener('click', () => {
            this.handleSettings();
        });

        // 帮助按钮
        const helpBtn = document.getElementById('helpBtn');
        helpBtn?.addEventListener('click', () => {
            this.handleHelp();
        });
    }

    // 更新页面信息
    updatePageInfo() {
        const currentPageEl = document.getElementById('currentPage');
        if (!currentPageEl) return;

        if (!this.currentTab) {
            currentPageEl.textContent = '未知页面';
            return;
        }

        const url = this.currentTab.url;
        
        if (url.includes('jimeng.jianying.com')) {
            currentPageEl.textContent = '即梦 AI';
            currentPageEl.style.color = '#4ade80';
        } else {
            currentPageEl.textContent = '非支持页面';
            currentPageEl.style.color = '#f87171';
        }
    }

    // 更新插件状态
    updateStatus(status, isActive) {
        const statusEl = document.getElementById('pluginStatus');
        const indicatorEl = document.getElementById('statusIndicator');
        
        if (statusEl) {
            statusEl.textContent = status;
        }
        
        if (indicatorEl) {
            indicatorEl.className = `status-indicator ${isActive ? 'status-active' : 'status-inactive'}`;
        }
    }

    // 更新检测到的内容数量
    updateDetectedContent(count) {
        const contentEl = document.getElementById('detectedContent');
        if (contentEl) {
            contentEl.textContent = `${count} 个`;
            contentEl.style.color = count > 0 ? '#4ade80' : '#f87171';
        }
    }

    // 检查页面状态
    async checkPageStatus() {
        if (!this.currentTab || !this.currentTab.url.includes('jimeng.jianying.com')) {
            this.updateStatus('页面不支持', false);
            return;
        }

        try {
            this.showLoading(true);
            
            // 向内容脚本发送消息检查状态
            const response = await chrome.tabs.sendMessage(this.currentTab.id, {
                action: 'getStatus'
            });

            if (response && response.success) {
                this.updateStatus('正常运行', true);
                this.updateDetectedContent(response.mediaCount || 0);
            } else {
                this.updateStatus('内容脚本未响应', false);
            }

        } catch (error) {
            console.error('检查页面状态失败:', error);
            this.updateStatus('检测失败', false);
        } finally {
            this.showLoading(false);
        }
    }

    // 处理刷新检测
    async handleRefresh() {
        if (!this.currentTab || !this.currentTab.url.includes('jimeng.jianying.com')) {
            this.showNotification('请在即梦 AI 页面使用此功能', 'warning');
            return;
        }

        try {
            this.showLoading(true);
            
            // 向内容脚本发送刷新消息
            const response = await chrome.tabs.sendMessage(this.currentTab.id, {
                action: 'refresh'
            });

            if (response && response.success) {
                this.updateDetectedContent(response.mediaCount || 0);
                this.showNotification('检测完成', 'success');
            } else {
                this.showNotification('刷新失败', 'error');
            }

        } catch (error) {
            console.error('刷新检测失败:', error);
            this.showNotification('刷新失败', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    // 处理设置
    handleSettings() {
        // 打开设置页面
        chrome.tabs.create({
            url: chrome.runtime.getURL('options.html')
        });
    }

    // 处理帮助
    handleHelp() {
        const helpContent = `
使用方法：

1. 访问即梦 AI 网站 (jimeng.jianying.com)
2. 浏览或生成视频/图片内容
3. 在媒体内容上会自动显示"无水印下载"按钮
4. 点击按钮即可下载无水印版本

注意事项：
• 仅支持即梦 AI 平台
• 下载的文件会保存到默认下载目录
• 请遵守相关法律法规和平台使用条款

如有问题，请检查：
• 是否在支持的页面
• 浏览器是否允许下载
• 网络连接是否正常
        `;

        alert(helpContent);
    }

    // 显示加载状态
    showLoading(show) {
        const loadingEl = document.getElementById('loading');
        const contentEl = document.querySelector('.content > *:not(.loading)');
        
        if (loadingEl) {
            loadingEl.classList.toggle('hidden', !show);
        }
    }

    // 显示通知
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? '#4ade80' : type === 'error' ? '#f87171' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease-out;
        `;

        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
        `;
        document.head.appendChild(style);

        // 添加到页面
        document.body.appendChild(notification);

        // 3秒后自动移除
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 300);
        }, 3000);
    }

    // 获取存储的设置
    async getSettings() {
        try {
            const result = await chrome.storage.sync.get({
                autoDetect: true,
                downloadPath: '',
                showNotifications: true,
                preferOriginal: true
            });
            return result;
        } catch (error) {
            console.error('获取设置失败:', error);
            return {};
        }
    }

    // 保存设置
    async saveSettings(settings) {
        try {
            await chrome.storage.sync.set(settings);
            return true;
        } catch (error) {
            console.error('保存设置失败:', error);
            return false;
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new PopupManager();
});

// 监听来自内容脚本的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updatePopup') {
        // 更新弹窗状态
        console.log('收到状态更新:', request.data);
    }
});