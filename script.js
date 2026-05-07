// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    // 프로필 이미지 fade-in 효과
    const profileImage = document.querySelector('.profile-image');
    profileImage.style.opacity = '0';
    profileImage.style.transition = 'opacity 1s ease-in';
    
    // 약간의 지연 후 fade-in 시작
    setTimeout(() => {
        profileImage.style.opacity = '1';
    }, 100);
    
    // 시간대별 인사말 설정
    function setGreeting() {
        const greetingElement = document.getElementById('greeting');
        const now = new Date();
        const hour = now.getHours();
        
        let greeting = '';
        if (hour >= 6 && hour < 12) {
            greeting = '좋은 아침이에요 ☀️';
        } else if (hour >= 12 && hour < 18) {
            greeting = '반가워요 🌤️';
        } else if (hour >= 18 && hour < 22) {
            greeting = '좋은 저녁이에요 🌙';
        } else {
            greeting = '늦은 밤까지 고생이에요 ⭐';
        }
        
        greetingElement.textContent = greeting;
    }
    
    setGreeting();
    
    // 다크모드 토글 기능
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const body = document.body;
    
    // 로컬 스토리지에서 다크모드 상태 불러오기
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
        themeIcon.textContent = '🌙';
    }
    
    // 다크모드 토글 버튼 클릭 이벤트
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        
        // 아이콘 변경
        themeIcon.textContent = isDark ? '🌙' : '☀️';
        
        // 로컬 스토리지에 상태 저장
        localStorage.setItem('darkMode', isDark);
    });
    
    // 모든 SNS 링크 버튼에 클릭 이벤트 추가
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 이메일 링크는 기본 동작 유지 (mailto:)
            if (href.startsWith('mailto:')) {
                return; // 기본 동작 허용
            }
            
            // 다른 링크들은 새 창으로 열기
            e.preventDefault();
            window.open(href, '_blank', 'noopener,noreferrer');
        });
    });
    
    // 타이핑 효과
    const typingText = document.querySelector('.typing-text');
    const texts = [
        '하루하루 열심히 살아가는 개발자 서희찬입니다. 편하게 연락주세요.',
        '새로운 기술을 배우고 성장하는 것을 좋아합니다.',
        '함께 성장할 수 있는 기회를 기다리고 있습니다.'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100; // 타이핑 속도 (ms)
    
    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            // 텍스트 삭제
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // 삭제는 더 빠르게
        } else {
            // 텍스트 타이핑
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // 타이핑 속도
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            // 타이핑 완료, 3초 대기 후 삭제 시작
            typingSpeed = 3000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // 삭제 완료, 다음 텍스트로 이동
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // 다음 텍스트 시작 전 약간의 대기
        }
        
        setTimeout(typeText, typingSpeed);
    }
    
    // 타이핑 효과 시작
    typeText();
    
    // 커스텀 커서 초기화
    initCustomCursor();
    
    // 파티클 시스템 초기화
    initParticles();
});

// 커스텀 커서 시스템
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let lastTrailTime = 0;
    
    // 마우스 이동 추적
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // 트레일 효과 (0.05초마다 생성)
        const now = Date.now();
        if (now - lastTrailTime > 50) {
            createTrail(e.clientX, e.clientY);
            lastTrailTime = now;
        }
    });
    
    // 부드러운 커서 이동 애니메이션
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // 트레일 생성 함수
    function createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        // 애니메이션 후 제거
        setTimeout(() => {
            trail.remove();
        }, 500);
    }
    
    // 호버 가능한 요소들
    const hoverElements = document.querySelectorAll('a, button, .social-link, .theme-toggle');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
    
    // 마우스가 화면 밖으로 나갔을 때
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

// 파티클 시스템
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    // 캔버스 크기 설정
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // 파티클 설정
    const particleCount = 50;
    const connectionDistance = 150;
    const mouseRadius = 100;
    
    // 마우스 위치
    const mouse = {
        x: null,
        y: null
    };
    
    // 마우스 위치 추적
    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    document.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // 파티클 클래스
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            // 경계 처리
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // 마우스 회피
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouseRadius) {
                    const angle = Math.atan2(dy, dx);
                    const force = (mouseRadius - distance) / mouseRadius;
                    this.vx += Math.cos(angle) * force * 0.1;
                    this.vy += Math.sin(angle) * force * 0.1;
                }
            }
            
            // 속도 제한
            const maxSpeed = 1;
            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed > maxSpeed) {
                this.vx = (this.vx / speed) * maxSpeed;
                this.vy = (this.vy / speed) * maxSpeed;
            }
            
            // 위치 업데이트
            this.x += this.vx;
            this.y += this.vy;
            
            // 경계 밖으로 나가면 반대편으로 이동
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        
        draw(color) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        }
    }
    
    // 파티클 배열 생성
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // 애니메이션 루프
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 다크모드에 따라 파티클 색상 변경
        const isDarkMode = document.body.classList.contains('dark-mode');
        const particleColor = isDarkMode ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.5)';
        const lineColor = isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)';
        
        // 연결선 그리기
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    const opacity = (1 - distance / connectionDistance) * 0.5;
                    const lineOpacity = isDarkMode ? opacity * 0.5 : opacity;
                    ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        
        // 파티클 업데이트 및 그리기
        particles.forEach(particle => {
            particle.update();
            particle.draw(particleColor);
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

