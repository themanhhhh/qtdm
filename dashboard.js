/**
 * Dashboard JavaScript
 * NhaThongMinh - Real Estate Platform
 */

document.addEventListener('DOMContentLoaded', function () {
    // Elements
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    // Toggle Sidebar (Desktop)
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function () {
            sidebar.classList.toggle('collapsed');
            // Save preference
            localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
        });
    }

    // Load sidebar preference
    const sidebarCollapsed = localStorage.getItem('sidebarCollapsed');
    if (sidebarCollapsed === 'true' && window.innerWidth > 992) {
        sidebar.classList.add('collapsed');
    }

    // Toggle Sidebar (Mobile)
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            sidebar.classList.toggle('open');
            sidebarOverlay.classList.toggle('active');
            document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
        });
    }

    // Close sidebar on overlay click
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function () {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Handle window resize
    window.addEventListener('resize', function () {
        if (window.innerWidth > 992) {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Active navigation link
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(item => {
        item.addEventListener('click', function () {
            navLinks.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Animate stats on scroll
    const statCards = document.querySelectorAll('.stat-card');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.5s ease forwards';
                statObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statCards.forEach(card => {
        statObserver.observe(card);
    });

    // Add fadeInUp animation
    const style = document.createElement('style');
    style.textContent = `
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
    document.head.appendChild(style);

    // User menu dropdown (placeholder)
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.addEventListener('click', function () {
            // TODO: Implement user dropdown menu
            console.log('User menu clicked');
        });
    }

    // Notification button (placeholder)
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function () {
            // TODO: Implement notifications dropdown
            console.log('Notifications clicked');
        });
    }

    // Chart filter change (placeholder)
    const chartFilter = document.querySelector('.chart-filter');
    if (chartFilter) {
        chartFilter.addEventListener('change', function () {
            // TODO: Implement chart data update
            console.log('Chart filter changed to:', this.value);

            // Animate chart bars
            const chartBars = document.querySelectorAll('.chart-bar');
            chartBars.forEach(bar => {
                const currentHeight = parseFloat(getComputedStyle(bar).getPropertyValue('--height'));
                const newHeight = Math.floor(Math.random() * 60) + 30 + '%';
                bar.style.setProperty('--height', newHeight);
                bar.style.animation = 'none';
                bar.offsetHeight; // Trigger reflow
                bar.style.animation = 'growUp 0.8s ease-out forwards';
            });
        });
    }

    // Appointment actions
    const confirmBtns = document.querySelectorAll('.btn-icon-small.confirm');
    const cancelBtns = document.querySelectorAll('.btn-icon-small.cancel');

    confirmBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const appointmentItem = this.closest('.appointment-item');
            appointmentItem.style.background = 'rgba(34, 197, 94, 0.1)';
            appointmentItem.style.borderLeft = '4px solid var(--success-500)';
            this.closest('.appointment-actions').innerHTML = '<span style="color: var(--success-500); font-weight: 600;">✓ Đã xác nhận</span>';
        });
    });

    cancelBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const appointmentItem = this.closest('.appointment-item');
            appointmentItem.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                appointmentItem.remove();
            }, 300);
        });
    });

    // Add fadeOut animation
    const fadeOutStyle = document.createElement('style');
    fadeOutStyle.textContent = `
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(20px);
            }
        }
    `;
    document.head.appendChild(fadeOutStyle);

    // Search functionality (placeholder)
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function () {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                // TODO: Implement search
                console.log('Searching for:', this.value);
            }, 500);
        });
    }

    // Property item click
    const propertyItems = document.querySelectorAll('.property-item');
    propertyItems.forEach(item => {
        item.addEventListener('click', function () {
            // TODO: Navigate to property detail
            console.log('Property clicked');
        });
        item.style.cursor = 'pointer';
    });

    // Greeting based on time
    const welcomeHeading = document.querySelector('.welcome-text h1');
    if (welcomeHeading) {
        const hour = new Date().getHours();
        let greeting = 'Chào';

        if (hour >= 5 && hour < 12) {
            greeting = 'Chào buổi sáng';
        } else if (hour >= 12 && hour < 18) {
            greeting = 'Chào buổi chiều';
        } else {
            greeting = 'Chào buổi tối';
        }

        const userName = welcomeHeading.textContent.split(',')[1] || ', Nguyễn Văn A! 👋';
        welcomeHeading.textContent = `${greeting},${userName}`;
    }

    console.log('Dashboard initialized successfully!');
});
