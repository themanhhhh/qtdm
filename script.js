// ===============================
// NhaThongMinh - JavaScript
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initChatbot();
    initContactForm();
    initAnimations();
});

// ===============================
// Navbar Scroll Effect
// ===============================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '12px 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '16px 0';
        }
        
        lastScroll = currentScroll;
    });
}

// ===============================
// Mobile Menu
// ===============================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });
    }
}

// ===============================
// Chatbot
// ===============================
function initChatbot() {
    const chatbot = document.getElementById('chatbot');
    const toggle = document.getElementById('chatbotToggle');
    const chatWindow = document.getElementById('chatbotWindow');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const messagesContainer = document.getElementById('chatbotMessages');
    
    // Toggle chatbot
    toggle.addEventListener('click', () => {
        chatbot.classList.toggle('active');
    });
    
    // Quick replies
    const quickReplies = document.querySelectorAll('.quick-reply');
    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => {
            sendMessage(btn.textContent);
        });
    });
    
    // Send message
    sendBtn.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            sendMessage(message);
            chatInput.value = '';
        }
    });
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = chatInput.value.trim();
            if (message) {
                sendMessage(message);
                chatInput.value = '';
            }
        }
    });
    
    function sendMessage(text) {
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'message user';
        userMessage.innerHTML = `<p style="background: var(--gradient-primary); color: white; margin-left: auto; max-width: 80%;">${text}</p>`;
        messagesContainer.appendChild(userMessage);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Simulate bot response
        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'message bot';
            
            let response = '';
            if (text.toLowerCase().includes('căn hộ') || text.toLowerCase().includes('tìm')) {
                response = 'Bạn đang tìm căn hộ với tiêu chí gì? Tôi có thể giúp bạn tìm căn hộ 1-3 phòng ngủ tại các dự án Vinhomes, Sunshine City, Masteri... với mức giá từ 2-5 tỷ.';
            } else if (text.toLowerCase().includes('giá') || text.toLowerCase().includes('thị trường')) {
                response = 'Giá căn hộ tại Hà Nội hiện tại:\n• Vành đai 2: 45-60 triệu/m²\n• Vành đai 3: 35-50 triệu/m²\n• Ngoại thành: 25-40 triệu/m²\nBạn quan tâm khu vực nào?';
            } else if (text.toLowerCase().includes('pháp lý') || text.toLowerCase().includes('luật')) {
                response = 'Chúng tôi hợp tác với các công ty luật uy tín như Minh Khuê, Dương Gia. Dịch vụ bao gồm:\n• Kiểm tra pháp lý bất động sản\n• Hỗ trợ công chứng\n• Tư vấn hợp đồng mua bán\nBạn cần tư vấn vấn đề gì?';
            } else {
                response = 'Cảm ơn bạn đã liên hệ! Đội ngũ tư vấn viên sẽ liên hệ lại trong thời gian sớm nhất. Hoặc bạn có thể gọi hotline: 1900 xxxx xx để được hỗ trợ ngay.';
            }
            
            botMessage.innerHTML = `<p>${response.replace(/\n/g, '<br>')}</p>`;
            messagesContainer.appendChild(botMessage);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 1000);
    }
}

// ===============================
// Contact Form
// ===============================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Đang gửi...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Show success message
                alert('Cảm ơn bạn đã gửi yêu cầu! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// ===============================
// Scroll Animations
// ===============================
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animateElements = document.querySelectorAll('.feature-card, .pricing-card, .customer-card, .partner-category, .step');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animation class
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// ===============================
// Smooth Scroll for Navigation
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===============================
// Counter Animation for Stats
// ===============================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Initialize counters when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const value = parseInt(stat.textContent);
                if (!isNaN(value)) {
                    animateCounter(stat, value);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}
