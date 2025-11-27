document.addEventListener('DOMContentLoaded', function() {
    
    const slides = [
        'img/1.jpg',
        'img/33.jpg', 
        'img/34.jpg'
    ];
    
    let currentSlide = 0;
    const sec1 = document.querySelector('.sec1');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    function showSlide(index) {
        sec1.style.backgroundImage = `url("${slides[index]}")`;
        
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });
});

const menuIcon = document.getElementById('menuIcon');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu() {
    menuIcon.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    if (mobileMenu.classList.contains('active')) {
        document.addEventListener('click', closeMenuOnClickOutside);
    } else {
        document.removeEventListener('click', closeMenuOnClickOutside);
    }
}

function closeMenuOnClickOutside(event) {
    if (!menuIcon.contains(event.target) && !mobileMenu.contains(event.target)) {
        toggleMenu();
    }
}

menuIcon.addEventListener('click', function(event) {
    event.stopPropagation();
    toggleMenu();
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && mobileMenu.classList.contains('active')) {
        toggleMenu();
    }
});

mobileMenu.querySelectorAll('p').forEach(item => {
    item.addEventListener('click', function() {
        toggleMenu();
    });
});