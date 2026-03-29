document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Pause animations initially until observed
    document.querySelectorAll('.fade-in, .fade-in-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });

    // Skin Consultation Feature Logic
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('skin-photo');
    const resultArea = document.getElementById('analysis-result');
    const loader = resultArea.querySelector('.loader');
    const resultContent = resultArea.querySelector('.result-content');

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            simulateAnalysis();
        }
    });

    // Drag and drop support
    const dropZone = document.getElementById('upload-container');
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.style.background = 'rgba(195, 153, 122, 0.1)';
            dropZone.style.borderColor = 'var(--clr-primary-dark)';
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.style.background = 'rgba(195, 153, 122, 0.05)';
            dropZone.style.borderColor = 'var(--clr-primary)';
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files && files.length > 0) {
            fileInput.files = files; // Assign files to input
            simulateAnalysis();
        }
    }, false);

    function simulateAnalysis() {
        // Show result area and loader
        resultArea.classList.remove('hidden');
        loader.classList.remove('hidden');
        resultContent.classList.add('hidden');

        // Scroll to result slightly
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Simulate API call and analysis delay
        setTimeout(() => {
            loader.classList.add('hidden');
            resultContent.classList.remove('hidden');
            
            // Randomize result slightly for effect using Thai translations
            const conditions = [
                'ผิวขาดน้ำและมีรอยแดงประปราย', 
                'มีสัญญาณของริ้วรอยแรกเริ่ม', 
                'ผิวหมองคล้ำและสีผิวไม่สม่ำเสมอ', 
                'มีแนวโน้มเป็นสิวและรูขุมขนกว้าง'
            ];
            const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
            document.getElementById('detected-issue').innerHTML = `ปัญหาที่ตรวจพบ: <strong class="text-primary">${randomCondition}</strong>`;
            
        }, 2000);
    }
});
