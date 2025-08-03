      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-X1GB6HVFZ6');

        // Initialize Swiper
    document.addEventListener('DOMContentLoaded', function() {
        const swiper = new Swiper('.testimonials-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    });

          // Animate numbers counting up
    document.addEventListener('DOMContentLoaded', function() {
        const statNumbers = document.querySelectorAll('.stat-number');
        const speed = 200;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const count = parseInt(stat.innerText);
            const increment = target / speed;
            
            if(count < target) {
                stat.innerText = Math.floor(count + increment);
                setTimeout(updateCount, 1);
            } else {
                stat.innerText = target;
            }
            
            function updateCount() {
                const current = parseInt(stat.innerText);
                const increment = target / speed;
                
                if(current < target) {
                    stat.innerText = Math.floor(current + increment);
                    setTimeout(updateCount, 1);
                } else {
                    stat.innerText = target;
                }
            }
        });
    });
    