// ملف JavaScript منفصل لتحسين الأداء
'use strict';

// متغيرات عامة
let currentImageURL = null;
let analysisInProgress = false;
let isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// إنشاء الشبكة العصبية في الخلفية
function createNeuralNetwork() {
    const network = document.getElementById('neuralNetwork');
    if (!network) return;

    // تحديد عدد العقد بناءً على حجم الشاشة ونوع الجهاز
    let nodeCount;
    if (window.innerWidth < 480) {
        nodeCount = isTouchDevice ? 10 : 15;
    } else if (window.innerWidth < 768) {
        nodeCount = isTouchDevice ? 12 : 18;
    } else {
        nodeCount = isTouchDevice ? 15 : 25;
    }

    for (let i = 0; i < nodeCount; i++) {
        const node = document.createElement('div');
        node.className = 'node';
        node.style.left = Math.random() * 100 + '%';
        node.style.top = Math.random() * 100 + '%';
        node.style.animationDelay = Math.random() * 3 + 's';

        // تحسين حجم العقد للشاشات اللمسية
        if (isTouchDevice) {
            node.style.width = '6px';
            node.style.height = '6px';
        }

        network.appendChild(node);

        // إضافة اتصالات
        if (i > 0) {
            const connection = document.createElement('div');
            connection.className = 'connection';
            connection.style.left = Math.random() * 100 + '%';
            connection.style.top = Math.random() * 100 + '%';
            connection.style.width = Math.random() * 200 + 50 + 'px';
            connection.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            connection.style.animationDelay = Math.random() * 4 + 's';
            network.appendChild(connection);
        }
    }
}

// تهيئة الموقع
function initializeApp() {
    // إنشاء الشبكة العصبية
    createNeuralNetwork();

    // إضافة مستمعي الأحداث
    setupEventListeners();

    // تحسين الأداء
    optimizePerformance();

    // تحسين العرض للشاشات الصغيرة
    adjustForScreenSize();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // مستمع لرفع الملفات بالسحب والإفلات
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleDrop);

        // إضافة مستمعي الأحداث للمس للشاشات اللمسية
        if (isTouchDevice) {
            uploadArea.addEventListener('touchstart', handleTouchStart);
            uploadArea.addEventListener('touchend', handleTouchEnd);
        }
    }

    // مستمع لتغيير حجم النافذة
    window.addEventListener('resize', debounce(handleResize, 250));

    // مستمع للوحة المفاتيح
    document.addEventListener('keydown', handleKeyDown);

    // مستمع للتمرير لتحسين الأداء على الأجهزة المحمولة
    if (isTouchDevice) {
        document.addEventListener('touchmove', debounce(handleTouchMove, 100));
    }
}

// معالج بدء اللمس
function handleTouchStart(e) {
    e.currentTarget.classList.add('dragover');
}

// معالج انتهاء اللمس
function handleTouchEnd(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');

    // محاكاة النقر لفتح مربع اختيار الملف
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.click();
    }
}

// معالج التمرير اللمسي
function handleTouchMove(e) {
    // يمكن إضافة تحسينات للتمرير هنا إذا لزم الأمر
}

// معالج السحب فوق المنطقة
function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

// معالج مغادرة منطقة السحب
function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
}

// معالج إسقاط الملف
function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        analyzeImage(files[0]);
    }
}

// معالج تغيير حجم النافذة
function handleResize() {
    // إعادة إنشاء الشبكة العصبية للشاشات الصغيرة
    const network = document.getElementById('neuralNetwork');
    if (network && network.children.length > 0) {
        network.innerHTML = '';
        createNeuralNetwork();
    }

    // تعديل العرض بناءً على حجم الشاشة
    adjustForScreenSize();
}

// تعديل العرض بناءً على حجم الشاشة
function adjustForScreenSize() {
    const analyzerWindow = document.getElementById('analyzerWindow');
    if (!analyzerWindow) return;

    // تعديل موضع النافذة العائمة للشاشات الصغيرة
    if (window.innerWidth < 768) {
        analyzerWindow.style.padding = '1rem';
        analyzerWindow.style.borderRadius = '15px';
        analyzerWindow.style.width = '95%';
    } else {
        analyzerWindow.style.padding = '2.5rem';
        analyzerWindow.style.borderRadius = '25px';
        analyzerWindow.style.width = '95%';
        analyzerWindow.style.maxWidth = '600px';
    }

    // تعديل عرض النافذة للشاشات الصغيرة جداً
    if (window.innerWidth < 480) {
        analyzerWindow.style.width = '98%';
        analyzerWindow.style.padding = '0.8rem';
    }

    // تعديل موضع النافذة للشاشات الصغيرة
    if (window.innerWidth < 768) {
        analyzerWindow.style.top = '5%';
        analyzerWindow.style.left = '50%';
        analyzerWindow.style.transform = 'translateX(-50%)';
        analyzerWindow.style.maxHeight = '90vh';
        analyzerWindow.style.overflowY = 'auto';
    } else {
        analyzerWindow.style.top = '50%';
        analyzerWindow.style.left = '50%';
        analyzerWindow.style.transform = 'translate(-50%, -50%)';
        analyzerWindow.style.maxHeight = 'none';
        analyzerWindow.style.overflowY = 'visible';
    }
}

// معالج لوحة المفاتيح
function handleKeyDown(e) {
    // إغلاق النافذة بالضغط على Escape
    if (e.key === 'Escape') {
        closeAnalyzer();
    }

    // فتح النافذة بالضغط على Enter أو Space
    if ((e.key === 'Enter' || e.key === ' ') && !document.getElementById('analyzerWindow').style.display) {
        e.preventDefault();
        openAnalyzer();
    }
}

// تحسين الأداء
function optimizePerformance() {
    // تأخير تحميل الخطوط
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            const link = document.createElement('link');
            link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap';
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        });
    }

    // تحسين الصور
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.loading = 'lazy';
        });
    }

    // تحسين الأداء على الأجهزة ذات الموارد المحدودة
    if (navigator.hardwareConcurrency <= 2 || /Android|iPhone|iPad|iPod/.test(navigator.userAgent)) {
        document.body.classList.add('low-performance');
    }
}

// دالة debounce لتحسين الأداء
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// فتح محلل الشارتات
function openAnalyzer() {
    const analyzerWindow = document.getElementById('analyzerWindow');
    if (analyzerWindow) {
        analyzerWindow.style.display = 'block';
        analyzerWindow.setAttribute('aria-hidden', 'false');

        // تعديل موضع النافذة للشاشات الصغيرة
        adjustForScreenSize();

        // التركيز على النافذة
        const firstFocusable = analyzerWindow.querySelector('button, input, [tabindex]');
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }
}

// إغلاق محلل الشارتات
function closeAnalyzer() {
    const analyzerWindow = document.getElementById('analyzerWindow');
    if (analyzerWindow) {
        analyzerWindow.style.display = 'none';
        analyzerWindow.setAttribute('aria-hidden', 'true');
        resetAnalyzer();
    }
}

// إعادة تعيين المحلل
function resetAnalyzer() {
    if (analysisInProgress) return;

    // إظهار منطقة الرفع وإخفاء الباقي
    const uploadArea = document.getElementById('uploadArea');
    const analysisArea = document.getElementById('analysisArea');
    const resultsArea = document.getElementById('resultsArea');

    if (uploadArea) uploadArea.style.display = 'block';
    if (analysisArea) analysisArea.style.display = 'none';
    if (resultsArea) resultsArea.style.display = 'none';

    // إزالة تأثير الاختفاء
    if (resultsArea) {
        resultsArea.classList.remove('fade-out');
        resultsArea.style.position = 'static';
    }

    // إزالة عنصر العد التنازلي إن وجد
    const countdownOverlay = document.querySelector('.countdown-overlay');
    if (countdownOverlay) {
        countdownOverlay.remove();
    }

    // إعادة تعيين الخطوات
    for (let i = 1; i <= 5; i++) {
        const step = document.getElementById('step' + i);
        if (step) step.classList.remove('active');
    }

    const progressFill = document.getElementById('progressFill');
    if (progressFill) progressFill.style.width = '0%';

    // مسح بيانات الصورة
    clearImageData();

    console.log('🔄 تم إعادة تعيين المحلل');
}

// مسح بيانات الصورة
function clearImageData() {
    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
        currentImageURL = null;
    }

    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.value = '';
    }
}

// تحليل الصورة
function analyzeImage(file) {
    if (!file || analysisInProgress) return;

    // التحقق من نوع الملف
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/bmp'];
    if (!allowedTypes.includes(file.type)) {
        showError('نوع الملف غير مدعوم. يرجى رفع صورة بصيغة JPG, PNG, WEBP, أو BMP');
        return;
    }

    // التحقق من حجم الملف (أقل من 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showError('حجم الملف كبير جداً. يرجى رفع صورة أقل من 10MB');
        return;
    }

    analysisInProgress = true;

    // حفظ URL الصورة مؤقتاً
    currentImageURL = URL.createObjectURL(file);

    // إخفاء منطقة الرفع وإظهار التحليل
    const uploadArea = document.getElementById('uploadArea');
    const analysisArea = document.getElementById('analysisArea');

    if (uploadArea) uploadArea.style.display = 'none';
    if (analysisArea) analysisArea.style.display = 'block';

    // بدء التحليل المتطور
    performAdvancedAnalysis(file);

    console.log('📁 تم رفع الصورة:', {
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        type: file.type
    });
}

// عرض رسالة خطأ
function showError(message) {
    // إنشاء نافذة خطأ مخصصة بدلاً من استخدام alert
    const errorModal = document.createElement('div');
    errorModal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(10, 11, 30, 0.98);
        border: 2px solid #ef4444;
        border-radius: 15px;
        padding: 2rem;
        z-index: 2000;
        text-align: center;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
        max-width: 90%;
        width: 300px;
    `;
    errorModal.innerHTML = `
        <h3 style="color: #ef4444; margin-bottom: 1rem;">خطأ</h3>
        <p style="color: #ffffff; margin-bottom: 1.5rem;">${message}</p>
        <button onclick="this.parentElement.remove()" style="
            background: linear-gradient(135deg, #ef4444, #dc2626);
            border: none;
            border-radius: 25px;
            padding: 0.8rem 2rem;
            color: white;
            font-weight: 600;
            cursor: pointer;
        ">موافق</button>
    `;
    document.body.appendChild(errorModal);
}

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initializeApp);

// تصدير الدوال للاستخدام العام
window.openAnalyzer = openAnalyzer;
window.closeAnalyzer = closeAnalyzer;
window.resetAnalyzer = resetAnalyzer;
window.analyzeImage = analyzeImage;