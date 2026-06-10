document.addEventListener('DOMContentLoaded', () => {
    // === Slide Navigation Logic ===
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const startBtn = document.getElementById('start-presentation-btn');
    
    let currentSlide = 1;
    const totalSlides = slides.length;

    function goToSlide(slideNum) {
        if (slideNum < 1 || slideNum > totalSlides) return;
        
        // Update active slide
        slides.forEach(slide => slide.classList.remove('active'));
        document.getElementById(`slide-${slideNum}`).classList.add('active');
        
        // Update indicators
        indicators.forEach(indicator => indicator.classList.remove('active'));
        document.querySelector(`.indicator[data-slide="${slideNum}"]`).classList.add('active');
        
        // Update progress bar
        const progressPercentage = (slideNum / totalSlides) * 100;
        progressFill.style.width = `${progressPercentage}%`;
        progressText.textContent = `${slideNum} / ${totalSlides}`;
        
        // Update buttons state
        prevBtn.disabled = slideNum === 1;
        nextBtn.disabled = slideNum === totalSlides;
        
        currentSlide = slideNum;
    }

    // Event Listeners for Nav Buttons
    prevBtn.addEventListener('click', () => {
        // In RTL, prevBtn moves to previous slide (lower index)
        goToSlide(currentSlide - 1);
    });

    nextBtn.addEventListener('click', () => {
        // In RTL, nextBtn moves to next slide (higher index)
        goToSlide(currentSlide + 1);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            // Next slide in RTL
            goToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowRight') {
            // Previous slide in RTL
            goToSlide(currentSlide - 1);
        }
    });

    // Indicators click event
    indicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const slideNum = parseInt(indicator.getAttribute('data-slide'));
            goToSlide(slideNum);
        });
    });

    // Start Button on Splash Screen
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            goToSlide(2);
        });
    }

    // === Security Exploit Simulation ===
    const simulateBtn = document.getElementById('simulate-exploit-btn');
    const exploitResult = document.getElementById('exploit-result-box');
    
    if (simulateBtn && exploitResult) {
        simulateBtn.addEventListener('click', () => {
            if (exploitResult.style.display === 'block') {
                exploitResult.style.display = 'none';
                simulateBtn.innerHTML = 'محاكاة استغلال ثغرة الكشف عن الرموز 🛠️';
            } else {
                exploitResult.style.display = 'block';
                simulateBtn.innerHTML = 'إخفاء نتائج المحاكاة ❌';
                // Trigger smooth scroll to result
                exploitResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    // === Interactive Mockup Elements ===
    const drawsRange = document.getElementById('draws-range');
    const sliderVal = document.getElementById('slider-current-val');
    const valueNodes = document.querySelectorAll('.draws-value-node');
    
    const gameSelect = document.getElementById('game-select');
    const regionSelect = document.getElementById('region-select');
    const packSelect = document.getElementById('pack-select');
    const whatsappMsgText = document.getElementById('whatsapp-message-text');
    const whatsappTime = document.getElementById('whatsapp-time');

    // Update WhatsApp Time Live
    function updateWhatsAppTime() {
        if (whatsappTime) {
            const now = new Date();
            let hours = now.getHours();
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const ampm = hours >= 12 ? 'م' : 'ص';
            hours = hours % 12;
            hours = hours ? hours : 12; // Hour '0' -> '12'
            whatsappTime.textContent = `${hours}:${minutes} ${ampm}`;
        }
    }
    updateWhatsAppTime();

    // Update WhatsApp Message Text
    function updateWhatsAppMessage() {
        if (!whatsappMsgText) return;

        const game = gameSelect.value;
        const region = regionSelect.value;
        
        const selectedPackOption = packSelect.options[packSelect.selectedIndex];
        const packName = selectedPackOption.value;
        const packPrice = selectedPackOption.getAttribute('data-price');
        
        const draws = drawsRange ? drawsRange.value : 1;

        const message = `أهلاً متجر وثّاب، أود طلب شحن:
اللعبة: ${game}
المنطقة / الحساب: ${region}
الفئة: ${packName}
السعر الإجمالي: ${packPrice} ر.س
عدد السحبات المحدد: ${draws} سحبة`;

        whatsappMsgText.textContent = message;
    }

    // Slider Event Listener
    if (drawsRange) {
        drawsRange.addEventListener('input', (e) => {
            const val = e.target.value;
            
            // Update slider current text
            if (sliderVal) {
                sliderVal.textContent = `عدد السحبات: ${val} ${val == 1 ? 'سحبة' : (val == 2 ? 'سحبتين' : 'سحبات')}`;
            }

            // Update active grid node
            valueNodes.forEach(node => {
                const nodeVal = node.getAttribute('data-val');
                if (nodeVal === val) {
                    node.classList.add('active');
                } else {
                    node.classList.remove('active');
                }
            });

            // Update WhatsApp message
            updateWhatsAppMessage();
        });
    }

    // Grid Node Clicking (alternate selector input)
    valueNodes.forEach(node => {
        node.addEventListener('click', () => {
            const val = node.getAttribute('data-val');
            if (drawsRange) {
                drawsRange.value = val;
                // Dispatch input event to trigger range input listener
                drawsRange.dispatchEvent(new Event('input'));
            }
        });
    });

    // Form Dropdown Change Events
    if (gameSelect) gameSelect.addEventListener('change', updateWhatsAppMessage);
    if (regionSelect) regionSelect.addEventListener('change', updateWhatsAppMessage);
    if (packSelect) packSelect.addEventListener('change', updateWhatsAppMessage);

    // Initial message call
    updateWhatsAppMessage();
});
