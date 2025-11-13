// Project category switching
document.addEventListener('DOMContentLoaded', function() {
    const categoryButtons = document.querySelectorAll('.project-category-btn');
    const projectContainers = document.querySelectorAll('.projects-container');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetCategory = this.getAttribute('data-category');

            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show target container, hide others
            projectContainers.forEach(container => {
                if (container.id === `${targetCategory}-projects`) {
                    container.classList.add('active');
                } else {
                    container.classList.remove('active');
                }
            });
        });
    });

    // Initialize swipers for both project sections
    new Swiper('#general-projects .swiper-container', {
        cssMode: true,
        loop: true,
        navigation: {
            nextEl: '#general-projects .swiper-button-next',
            prevEl: '#general-projects .swiper-button-prev',
        },
        pagination: {
            el: '#general-projects .swiper-pagination'
        },
        mousewheel: true,
        keyboard: true,
    });

    new Swiper('#python-projects .swiper-container', {
        cssMode: true,
        loop: true,
        navigation: {
            nextEl: '#python-projects .swiper-button-next',
            prevEl: '#python-projects .swiper-button-prev',
        },
        pagination: {
            el: '#python-projects .swiper-pagination'
        },
        mousewheel: true,
        keyboard: true,
    });
});