// ============================================
// تهيئة وتهيئة الموقع
// ============================================ 

document.addEventListener('DOMContentLoaded', function() {
    // إخفاء شريط التحميل بعد تحميل الصفحة
    setTimeout(() => {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.classList.add('hidden');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
        
        // تهيئة ScrollReveal
        initScrollReveal();
        
        // تهيئة جميع التأثيرات
        initAllEffects();
    }, 1500);
    
    // إعداد الشريط العلوي
    setupNavbar();
    
    // إعداد القائمة المتنقلة
    setupMobileMenu();
    
    // إعداد التمرير السلس
    setupSmoothScroll();
    
    // إعداد الزر العودة للأعلى
    setupBackToTop();
    
    // إعداد المخطط التنظيمي
    setupOrgChart();
    
    // إعداد زر التحميل
    setupDownloadButton();
    
    // إعداد تأثيرات التمرير
    setupScrollEffects();
    
    // إعداد السيارة المتحركة
    setupFloatingVehicle();
    
    // إعداد نظام الأدوات
    setupTooltips();
});

// ============================================
// تهيئة ScrollReveal للتأثيرات
// ============================================
function initScrollReveal() {
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            origin: 'bottom',
            distance: '60px',
            duration: 1000,
            delay: 200,
            reset: true,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
        });
        
        // تكوين تأثيرات محددة
        sr.reveal('.reveal-up', {
            interval: 100
        });
        
        sr.reveal('.feature-card', {
            interval: 150,
            origin: 'bottom',
            distance: '50px'
        });
        
        sr.reveal('.department-card', {
            interval: 200,
            origin: 'bottom',
            distance: '50px'
        });
        
        sr.reveal('.improvement-card', {
            interval: 150,
            origin: 'bottom',
            distance: '50px'
        });
        
        sr.reveal('.value-card', {
            interval: 100,
            origin: 'bottom',
            distance: '40px'
        });
        
        sr.reveal('.section-image', {
            duration: 1200,
            scale: 0.9,
            opacity: 0
        });
    }
}

// ============================================
// تهيئة جميع التأثيرات
// ============================================
function initAllEffects() {
    // تأثيرات بطيئة للعناصر
    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((element, index) => {
        const delay = element.dataset.delay || index * 100;
        setTimeout(() => {
            element.classList.add('revealed');
        }, delay);
    });
    
    // تأثيرات لشريط التقدم
    const levelFills = document.querySelectorAll('.level-fill, .bar-fill');
    levelFills.forEach(fill => {
        const width = fill.dataset.width || fill.style.width;
        if (width) {
            setTimeout(() => {
                fill.style.width = width.includes('%') ? width : width + '%';
            }, 500);
        }
    });
    
    // تأثيرات للأيقونات
    const icons = document.querySelectorAll('.illustration-icon, .value-icon i, .skill-icon');
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // تأثيرات للبطاقات
    const cards = document.querySelectorAll('.feature-card, .department-card, .improvement-card, .value-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // تأثيرات للعلامات
    const tags = document.querySelectorAll('.sector-tag, .card-tag, .success-tag');
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'translateY(-4px) scale(1.05)';
        });
        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ============================================
// إعداد شريط التنقل
// ============================================
function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // تأثيرات للروابط
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // تأثير النبض
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(0, 102, 179, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ============================================
// إعداد القائمة المتنقلة
// ============================================
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // إضافة تأثيرات للقائمة
            if (navLinks.classList.contains('active')) {
                const links = navLinks.querySelectorAll('li');
                links.forEach((link, index) => {
                    link.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
                    link.style.opacity = '0';
                });
            } else {
                const links = navLinks.querySelectorAll('li');
                links.forEach(link => {
                    link.style.animation = '';
                });
            }
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

// ============================================
// إعداد التمرير السلس
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // حساب الموقع مع مراعاة الشريط العلوي
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                // التمرير السلس
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة إذا كانت مفتوحة
                const menuToggle = document.querySelector('.menu-toggle');
                const navLinks = document.querySelector('.nav-links');
                if (menuToggle && navLinks && menuToggle.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    });
}

// ============================================
// إعداد زر العودة للأعلى
// ============================================
function setupBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.style.opacity = '1';
                backToTop.style.visibility = 'visible';
                backToTop.style.transform = 'translateY(0)';
            } else {
                backToTop.style.opacity = '0';
                backToTop.style.visibility = 'hidden';
                backToTop.style.transform = 'translateY(20px)';
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // تأثيرات عند المرور بالماوس
        backToTop.addEventListener('mouseenter', () => {
            backToTop.style.transform = 'scale(1.2) rotate(360deg)';
        });
        
        backToTop.addEventListener('mouseleave', () => {
            if (window.scrollY > 300) {
                backToTop.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    }
}

// ============================================
// إعداد المخطط التنظيمي
// ============================================
function setupOrgChart() {
    const orgNodes = document.querySelectorAll('.org-node');
    const tooltip = document.getElementById('orgTooltip');
    
    orgNodes.forEach(node => {
        // معلومات إضافية لكل عقدة
        const deptType = node.dataset.dept;
        const info = getDeptInfo(deptType);
        
        // تأثيرات عند المرور
        node.addEventListener('mouseenter', (e) => {
            node.style.transform = 'translateY(-10px) scale(1.05)';
            node.style.zIndex = '10';
            
            // عرض الأدوات المساعدة
            if (tooltip && info) {
                tooltip.innerHTML = `
                    <strong>${info.title}</strong><br>
                    <small>${info.description}</small>
                `;
                tooltip.style.opacity = '1';
                tooltip.style.left = e.pageX + 10 + 'px';
                tooltip.style.top = e.pageY + 10 + 'px';
            }
        });
        
        node.addEventListener('mousemove', (e) => {
            if (tooltip && info) {
                tooltip.style.left = e.pageX + 10 + 'px';
                tooltip.style.top = e.pageY + 10 + 'px';
            }
        });
        
        node.addEventListener('mouseleave', () => {
            node.style.transform = 'translateY(0) scale(1)';
            node.style.zIndex = '1';
            
            if (tooltip) {
                tooltip.style.opacity = '0';
            }
        });
        
        // تأثير النقر
        node.addEventListener('click', () => {
            node.classList.toggle('active');
            
            // تأثير الاهتزاز
            node.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                node.style.animation = '';
            }, 500);
        });
    });
    
    // معلومات القسم
    function getDeptInfo(deptType) {
        const info = {
            production: {
                title: 'Département Production',
                description: 'Gestion des lignes de production et optimisation des processus'
            },
            qualite: {
                title: 'Département Qualité',
                description: 'Contrôle qualité et conformité aux normes internationales'
            },
            logistique: {
                title: 'Département Logistique',
                description: 'Gestion de la chaîne d\'approvisionnement et distribution'
            },
            marketing: {
                title: 'Marketing & Commercial',
                description: 'Stratégies marketing et développement commercial'
            },
            rh: {
                title: 'Ressources Humaines',
                description: 'Gestion du capital humain et développement des compétences'
            }
        };
        
        return info[deptType] || null;
    }
}

// ============================================
// إعداد زر التحميل
// ============================================
function setupDownloadButton() {
    const downloadBtn = document.getElementById('downloadPresentation');
    const modal = document.getElementById('pdfModal');
    const confirmBtn = document.getElementById('confirmDownload');
    const cancelBtn = document.getElementById('cancelDownload');
    const closeBtn = document.getElementById('closeModal');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            if (modal) {
                modal.style.display = 'flex';
                setTimeout(() => {
                    modal.style.opacity = '1';
                }, 10);
            }
        });
    }
    
    // زر التأكيد
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            simulateDownload();
        });
    }
    
    // زر الإلغاء
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }
    
    // زر الإغلاق
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // إغلاق عند النقر خارج النافذة
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // محاكاة التحميل
    function simulateDownload() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += 2;
            progressFill.style.width = progress + '%';
            progressText.textContent = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                
                // رسالة النجاح
                setTimeout(() => {
                    const modalBody = document.querySelector('.modal-body');
                    if (modalBody) {
                        modalBody.innerHTML = `
                            <div class="download-success">
                                <i class="fas fa-check-circle success-icon"></i>
                                <h4>Téléchargement réussi!</h4>
                                <p>Le fichier a été téléchargé avec succès.</p>
                                <button class="modal-btn btn-primary" onclick="closeModal()">Fermer</button>
                            </div>
                        `;
                    }
                    
                    // تحديث زر التحميل الرئيسي
                    if (downloadBtn) {
                        const originalHTML = downloadBtn.innerHTML;
                        downloadBtn.innerHTML = `
                            <i class="fas fa-check btn-icon"></i>
                            <span class="btn-text">Téléchargé!</span>
                        `;
                        downloadBtn.style.background = 'linear-gradient(135deg, var(--green), #28a745)';
                        
                        setTimeout(() => {
                            downloadBtn.innerHTML = originalHTML;
                            downloadBtn.style.background = '';
                        }, 3000);
                    }
                }, 500);
            }
        }, 30);
    }
    
    // إغلاق النافذة
    window.closeModal = function() {
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
                // إعادة تعيين التقدم
                progressFill.style.width = '0%';
                progressText.textContent = '0%';
            }, 300);
        }
    };
}

// ============================================
// إعداد تأثيرات التمرير
// ============================================
function setupScrollEffects() {
    // تأثيرات التمرير للعناصر
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // تأثيرات خاصة لأنواع مختلفة من العناصر
                if (entry.target.classList.contains('skill-category')) {
                    const levelFill = entry.target.querySelector('.level-fill');
                    if (levelFill) {
                        const width = levelFill.dataset.width || levelFill.style.width;
                        if (width) {
                            setTimeout(() => {
                                levelFill.style.width = width.includes('%') ? width : width + '%';
                            }, 300);
                        }
                    }
                }
                
                if (entry.target.classList.contains('strength-item')) {
                    const barFill = entry.target.querySelector('.bar-fill');
                    if (barFill) {
                        const width = barFill.dataset.width;
                        if (width) {
                            setTimeout(() => {
                                barFill.style.width = width + '%';
                            }, entry.target.dataset.index * 100);
                        }
                    }
                }
            }
        });
    }, observerOptions);
    
    // مراقبة جميع العناصر التي تحتاج إلى تأثيرات
    const observedElements = document.querySelectorAll(
        '.feature-card, .department-card, .improvement-card, .value-card, .skill-category, .strength-item'
    );
    
    observedElements.forEach((element, index) => {
        if (element.classList.contains('strength-item')) {
            element.dataset.index = index;
        }
        observer.observe(element);
    });
    
    // تأثيرات التمرير للصور
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    const images = document.querySelectorAll('.section-image img, .products-img, .team-img, .data-img, .ceremony-img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        imageObserver.observe(img);
    });
}

// ============================================
// إعداد السيارة المتحركة
// ============================================
function setupFloatingVehicle() {
    const vehicle = document.querySelector('.floating-vehicle');
    
    if (vehicle) {
        // إعادة تشغيل الحركة عند إعادة تحميل الصفحة
        vehicle.style.animation = 'none';
        setTimeout(() => {
            vehicle.style.animation = 'drive 20s linear infinite';
        }, 10);
        
        // إيقاف الحركة عند التمرير السريع
        let scrollTimer;
        window.addEventListener('scroll', () => {
            vehicle.style.animationPlayState = 'paused';
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                vehicle.style.animationPlayState = 'running';
            }, 100);
        });
        
        // تفاعل عند النقر
        vehicle.addEventListener('click', () => {
            vehicle.style.animation = 'none';
            vehicle.style.transform = 'scale(1.5) rotate(360deg)';
            vehicle.style.color = 'var(--secondary-blue)';
            
            setTimeout(() => {
                vehicle.style.transform = '';
                vehicle.style.color = '';
                vehicle.style.animation = 'drive 20s linear infinite';
            }, 1000);
        });
    }
}

// ============================================
// إعداد نظام الأدوات المساعدة
// ============================================
function setupTooltips() {
    // إنشاء أنيميشن الريبل
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(rippleStyle);
    
    // أداة مساعدة لعناصر المعلومات
    const infoItems = document.querySelectorAll('.info-item, .stat-item, .footer-item');
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
}

// ============================================
// وظائف إضافية
// ============================================
// تحديث سنة حقوق النشر
function updateCopyrightYear() {
    const yearElements = document.querySelectorAll('.copyright-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

// تتبع الأحداث
function trackEvents() {
    // تتبع النقر على الروابط
    document.querySelectorAll('a[href^="#"], .cta-button, .download-btn').forEach(link => {
        link.addEventListener('click', function() {
            const linkText = this.textContent.trim() || this.getAttribute('aria-label') || 'Unknown Link';
            console.log(`Link clicked: ${linkText}`);
        });
    });
    
    // تتبع التمرير للأقسام
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log(`Section entered: ${entry.target.id}`);
            }
        });
    }, {
        threshold: 0.5
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// تهيئة عند تحميل الصفحة بالكامل
window.addEventListener('load', () => {
    updateCopyrightYear();
    trackEvents();
    
    // إضافة تأثير النبض للزر CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.classList.add('pulse');
            setTimeout(() => {
                ctaButton.classList.remove('pulse');
            }, 1000);
        }, 5000);
    }
    
    // إضافة تأثيرات CSS للنبض
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        .pulse {
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(0, 102, 179, 0.4);
            }
            70% {
                box-shadow: 0 0 0 20px rgba(0, 102, 179, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(0, 102, 179, 0);
            }
        }
    `;
    document.head.appendChild(pulseStyle);
});