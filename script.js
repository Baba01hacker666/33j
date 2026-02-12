/* ===================================
   DORAEMON CYBER TEAM - DEFACEMENT PAGE
   Advanced JavaScript with Effects & Animations
   Author: baba01hacker
   =================================== */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all effects
    initParticles();
    initMatrixRain();
    initTypewriter();
    initCounters();
    initWarningCarousel();
    initScrollAnimations();
    initGlitchEffect();
    init3DBackground();
    
    console.log('%c[!] SYSTEM BREACHED', 'color: #ff0040; font-size: 20px; font-weight: bold;');
    console.log('%c[+] Doraemon Cyber Team', 'color: #00ff41; font-size: 16px;');
    console.log('%c[+] baba01hacker', 'color: #ffff00; font-size: 16px;');
});

/* ===================================
   PARTICLES.JS CONFIGURATION
   =================================== */

function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#00ff41'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#00ff41',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: true,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

/* ===================================
   MATRIX RAIN EFFECT
   =================================== */

function initMatrixRain() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Characters for the matrix
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/~`';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    // Array of drop positions
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * canvas.height / fontSize;
    }
    
    // Draw the matrix
    function drawMatrix() {
        // Semi-transparent black to create fade effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Green text
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        // Loop through drops
        for (let i = 0; i < drops.length; i++) {
            // Random character
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            
            // Draw the character
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            // Reset drop to top randomly
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            // Increment drop
            drops[i]++;
        }
    }
    
    // Run the animation
    setInterval(drawMatrix, 33);
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

/* ===================================
   TYPEWRITER EFFECT
   =================================== */

function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;
    
    const text = 'DORAEMON CYBER TEAM';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typewriterElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 150);
        } else {
            // Add blinking cursor effect
            setTimeout(() => {
                const cursor = document.querySelector('.cursor');
                if (cursor) {
                    cursor.style.animation = 'cursorBlink 0.8s step-end infinite';
                }
            }, 500);
        }
    }
    
    // Start typing after a delay
    setTimeout(type, 1000);
}

/* ===================================
   ANIMATED COUNTERS
   =================================== */

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for triggering animation when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

/* ===================================
   WARNING MESSAGE CAROUSEL
   =================================== */

function initWarningCarousel() {
    const messages = document.querySelectorAll('.warning-message');
    if (messages.length === 0) return;
    
    let currentIndex = 0;
    
    function showNextMessage() {
        // Hide current message
        messages[currentIndex].classList.remove('active');
        
        // Move to next message
        currentIndex = (currentIndex + 1) % messages.length;
        
        // Show next message
        messages[currentIndex].classList.add('active');
    }
    
    // Change message every 3 seconds
    setInterval(showNextMessage, 3000);
}

/* ===================================
   SCROLL ANIMATIONS
   =================================== */

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.terminal-container, .stats-container, .timeline-container, .social-container');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(element);
    });
}

/* ===================================
   GLITCH EFFECT ON TITLE
   =================================== */

function initGlitchEffect() {
    const title = document.querySelector('.main-title');
    if (!title) return;
    
    // Random glitch effect
    setInterval(() => {
        if (Math.random() > 0.95) {
            title.style.textShadow = `
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ff0040,
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #00d9ff,
                0 0 10px #39ff14,
                0 0 20px #39ff14,
                0 0 30px #39ff14,
                0 0 40px #00ff41
            `;
            
            setTimeout(() => {
                title.style.textShadow = `
                    0 0 10px #39ff14,
                    0 0 20px #39ff14,
                    0 0 30px #39ff14,
                    0 0 40px #00ff41,
                    0 0 70px #00ff41,
                    0 0 80px #00ff41,
                    0 0 100px #00ff41
                `;
            }, 100);
        }
    }, 200);
}

/* ===================================
   3D BACKGROUND EFFECT WITH THREE.JS
   =================================== */

function init3DBackground() {
    if (typeof THREE === 'undefined') return;
    
    // Only initialize on larger screens
    if (window.innerWidth < 768) return;
    
    // Create scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.zIndex = '0';
    renderer.domElement.style.opacity = '0.3';
    
    document.body.insertBefore(renderer.domElement, document.body.firstChild);
    
    // Create particles
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    
    for (let i = 0; i < 1000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        vertices.push(x, y, z);
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0x00ff41,
        size: 2,
        transparent: true,
        opacity: 0.8
    });
    
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    camera.position.z = 500;
    
    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        particles.rotation.x += 0.0005;
        particles.rotation.y += 0.001;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

/* ===================================
   GSAP SCROLL ANIMATIONS
   =================================== */

if (typeof gsap !== 'undefined') {
    // Animate social links on hover
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            gsap.to(this, {
                scale: 1.1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        link.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
    
    // Animate timeline items on scroll
    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'power3.out'
        });
    });
}

/* ===================================
   KEYBOARD SHORTCUTS (EASTER EGGS)
   =================================== */

document.addEventListener('keydown', (e) => {
    // Konami Code: up, up, down, down, left, right, left, right, b, a
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;
    
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
    
    // CTRL + SHIFT + H for hidden message
    if (e.ctrlKey && e.shiftKey && e.key === 'H') {
        showHiddenMessage();
    }
});

function activateEasterEgg() {
    // Change colors temporarily
    document.documentElement.style.setProperty('--primary-green', '#ff00ff');
    document.documentElement.style.setProperty('--neon-green', '#ff00ff');
    
    // Show alert
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 0, 255, 0.9);
        color: #000;
        padding: 30px;
        border-radius: 10px;
        font-size: 24px;
        font-weight: bold;
        z-index: 10000;
        text-align: center;
    `;
    message.textContent = '🎮 KONAMI CODE ACTIVATED! 🎮';
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
        document.documentElement.style.setProperty('--primary-green', '#00ff41');
        document.documentElement.style.setProperty('--neon-green', '#39ff14');
    }, 3000);
}

function showHiddenMessage() {
    console.log('%c███████████████████████████████████████', 'color: #00ff41');
    console.log('%c█                                     █', 'color: #00ff41');
    console.log('%c█   DORAEMON CYBER TEAM               █', 'color: #00ff41');
    console.log('%c█   Security Through Knowledge        █', 'color: #00ff41');
    console.log('%c█   - baba01hacker                    █', 'color: #00ff41');
    console.log('%c█                                     █', 'color: #00ff41');
    console.log('%c███████████████████████████████████████', 'color: #00ff41');
}

/* ===================================
   RANDOM BINARY RAIN
   =================================== */

function createBinaryRain() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const binary = document.createElement('div');
            binary.style.cssText = `
                position: fixed;
                top: -20px;
                left: ${Math.random() * 100}%;
                color: #00ff41;
                font-family: monospace;
                font-size: 12px;
                opacity: 0.7;
                z-index: 5;
                pointer-events: none;
            `;
            binary.textContent = Math.random() > 0.5 ? '1' : '0';
            document.body.appendChild(binary);
            
            let pos = -20;
            const interval = setInterval(() => {
                pos += 2;
                binary.style.top = pos + 'px';
                
                if (pos > window.innerHeight) {
                    clearInterval(interval);
                    binary.remove();
                }
            }, 20);
        }
    }, 100);
}

// Activate binary rain
createBinaryRain();

/* ===================================
   CURSOR TRAIL EFFECT
   =================================== */

let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    // Add current position to trail
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    // Keep only recent positions
    cursorTrail = cursorTrail.filter(point => Date.now() - point.time < 500);
    
    // Limit trail length
    if (cursorTrail.length > maxTrailLength) {
        cursorTrail.shift();
    }
    
    // Create trail particle occasionally
    if (Math.random() > 0.9) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 3px;
            height: 3px;
            background: #00ff41;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 5px #00ff41;
        `;
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.style.transition = 'opacity 0.5s, transform 0.5s';
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0)';
            
            setTimeout(() => particle.remove(), 500);
        }, 10);
    }
});

/* ===================================
   TERMINAL TYPING SIMULATION
   =================================== */

function simulateTerminalTyping() {
    const terminalLines = document.querySelectorAll('.terminal-line .command');
    
    terminalLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        
        let charIndex = 0;
        setTimeout(() => {
            const interval = setInterval(() => {
                if (charIndex < text.length) {
                    line.textContent += text[charIndex];
                    charIndex++;
                } else {
                    clearInterval(interval);
                }
            }, 50);
        }, index * 1000);
    });
}

// Auto-start terminal typing
setTimeout(simulateTerminalTyping, 2000);

/* ===================================
   AUDIO CONTROLS (OPTIONAL)
   =================================== */

// Uncomment to enable background audio
/*
const audio = document.getElementById('bg-audio');
if (audio) {
    let audioPlaying = false;
    
    document.addEventListener('click', () => {
        if (!audioPlaying) {
            audio.play().catch(e => console.log('Audio autoplay prevented'));
            audioPlaying = true;
        }
    }, { once: true });
}
*/

/* ===================================
   PERFORMANCE MONITORING
   =================================== */

// Monitor FPS for performance
let lastTime = performance.now();
let frames = 0;
let fps = 0;

function measureFPS() {
    frames++;
    const currentTime = performance.now();
    
    if (currentTime >= lastTime + 1000) {
        fps = Math.round((frames * 1000) / (currentTime - lastTime));
        frames = 0;
        lastTime = currentTime;
        
        // Log FPS in console for debugging
        if (fps < 30) {
            console.warn(`Low FPS detected: ${fps}`);
        }
    }
    
    requestAnimationFrame(measureFPS);
}

measureFPS();

console.log('%c[+] All systems loaded successfully', 'color: #00ff41; font-weight: bold;');
console.log('%c[!] Remember: With great power comes great responsibility', 'color: #ffff00; font-style: italic;');
