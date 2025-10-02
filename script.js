// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== 导航栏滚动效果 ====================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 添加阴影效果
        if (currentScroll > 50) {
            navbar.classList.add('shadow');
        } else {
            navbar.classList.remove('shadow');
        }
        
        lastScroll = currentScroll;
    });
    
    // ==================== 平滑滚动 ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#login') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ==================== 滚动动画 ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    document.querySelectorAll('.card, .feature-card, .platform-card').forEach(el => {
        observer.observe(el);
    });
    
    // ==================== 下载按钮点击事件 ====================
    document.querySelectorAll('.btn:not([href="#"])').forEach(button => {
        if (button.textContent.includes('下载') || button.textContent.includes('立即下载')) {
            button.addEventListener('click', function(e) {
                if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
                    e.preventDefault();
                    showNotification('感谢您的关注！下载功能即将上线。', 'info');
                }
            });
        }
    });
    
    // ==================== 登录按钮 ====================
    const loginBtn = document.querySelector('a[href="#login"]');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('登录功能开发中，敬请期待！', 'info');
        });
    }
    
    // ==================== 联系我们按钮 ====================
    document.querySelectorAll('.btn').forEach(button => {
        if (button.textContent.includes('联系我们')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                showContactModal();
            });
        }
    });
    
    // ==================== 通知提示函数 ====================
    function showNotification(message, type = 'success') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-5 shadow-lg`;
        notification.style.cssText = 'z-index: 9999; min-width: 300px; animation: slideDown 0.3s ease;';
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="bi bi-info-circle-fill me-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // 3秒后自动消失
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // ==================== 联系我们模态框 ====================
    function showContactModal() {
        const modalHTML = `
            <div class="modal fade" id="contactModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold">联系我们</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="contactForm">
                                <div class="mb-3">
                                    <label class="form-label">姓名</label>
                                    <input type="text" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">邮箱</label>
                                    <input type="email" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">公司名称</label>
                                    <input type="text" class="form-control">
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">留言内容</label>
                                    <textarea class="form-control" rows="4" required></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer border-0">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                            <button type="button" class="btn btn-primary" onclick="submitContact()">提交</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 检查是否已存在模态框
        let existingModal = document.getElementById('contactModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = new bootstrap.Modal(document.getElementById('contactModal'));
        modal.show();
    }
    
    // 全局提交联系表单函数
    window.submitContact = function() {
        const form = document.getElementById('contactForm');
        if (form.checkValidity()) {
            showNotification('感谢您的留言！我们会尽快与您联系。', 'success');
            const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
            modal.hide();
            form.reset();
        } else {
            form.reportValidity();
        }
    };
    
    // ==================== 统计数字动画 ====================
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // ==================== 鼠标移动视差效果 ====================
    document.addEventListener('mousemove', function(e) {
        const images = document.querySelectorAll('.image-3d-hover');
        images.forEach(image => {
            const rect = image.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
                image.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            }
        });
    });
    
    // 重置图片位置
    document.addEventListener('mouseout', function(e) {
        if (e.target.classList.contains('image-3d-hover')) {
            e.target.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        }
    });
    
    // ==================== 移动端菜单关闭 ====================
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
    
    // ==================== 添加CSS动画 ====================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translate(-50%, -100%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
        
        @keyframes slideUp {
            from {
                opacity: 1;
                transform: translate(-50%, 0);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -100%);
            }
        }
    `;
    document.head.appendChild(style);
    
    // ==================== 页面加载完成提示 ====================
    console.log('美洽网站已加载完成！');
    console.log('版本: 1.0.0');
    console.log('框架: Bootstrap 5.3.0');
});

// ==================== 页面可见性API ====================
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        document.title = '期待您的回来 - 美洽|美洽下载-meiqia.one';
    } else {
        document.title = '美洽|美洽下载-meiqia.one';
    }
});

// ==================== 性能优化：图片懒加载 ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== 返回顶部按钮 ====================
window.addEventListener('scroll', function() {
    let backToTop = document.getElementById('backToTop');
    
    if (!backToTop) {
        backToTop = document.createElement('button');
        backToTop.id = 'backToTop';
        backToTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
        backToTop.className = 'btn btn-primary rounded-circle position-fixed';
        backToTop.style.cssText = 'bottom: 30px; right: 30px; width: 50px; height: 50px; display: none; z-index: 999; box-shadow: 0 5px 15px rgba(0,0,0,0.3);';
        document.body.appendChild(backToTop);
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

