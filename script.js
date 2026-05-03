// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Плавне появлення всіх li елементів по черзі
    const allLists = document.querySelectorAll('.info ul');
    allLists.forEach(list => {
        const items = list.querySelectorAll('li');
        items.forEach((li, index) => {
            li.style.setProperty('--li-index', index); // для CSS delay
        });
    });

    // Анімація заголовків при скролі
    const headings = document.querySelectorAll('.info h2');
    const observerOptions = {
        root: null,
        threshold: 0.1
    };

    const headingObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('fadeInHeading');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    headings.forEach(h => headingObserver.observe(h));

    // Плавне з’явлення секцій при скролі
    const sections = document.querySelectorAll('.info ul, header, footer');
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('fadeInSection');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // Плаваюче ефект при наведенні на li
    const listItems = document.querySelectorAll('.info li');
    listItems.forEach(li => {
        li.addEventListener('mouseenter', () => {
            li.style.transform = 'translateX(5px)';
            li.style.transition = 'transform 0.3s ease, color 0.3s ease';
            li.style.color = '#ff77a9';
        });
        li.addEventListener('mouseleave', () => {
            li.style.transform = 'translateX(0)';
            li.style.color = '#555';
        });
    });

    // Додаємо плавний ефект при наведенні на заголовки
    headings.forEach(h => {
        h.addEventListener('mouseenter', () => {
            h.style.transform = 'scale(1.05)';
            h.style.transition = 'transform 0.3s ease, color 0.3s ease';
            h.style.color = '#ff5599';
        });
        h.addEventListener('mouseleave', () => {
            h.style.transform = 'scale(1)';
            h.style.color = '#ff77a9';
        });
    });
});