document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('beta-form');
    const successMsg = document.getElementById('success-msg');
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        
        if (email) {
            // Simulate API call
            form.style.opacity = '0.5';
            form.querySelector('button').innerText = '신청 중...';
            form.querySelector('button').disabled = true;
            
            setTimeout(() => {
                form.classList.add('hidden');
                successMsg.classList.remove('hidden');
                console.log('Beta recruitment email captured:', email);
                
                // In production, you would use fetch() to send this to a backend or service:
                /*
                fetch('https://your-api.com/beta-signup', {
                    method: 'POST',
                    body: JSON.stringify({ email: email }),
                    headers: { 'Content-Type': 'application/json' }
                });
                */
            }, 1500);
        }
    });

    // Intersection Observer for fade-in effect on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .recruit-box').forEach(el => {
        observer.observe(el);
    });
});
