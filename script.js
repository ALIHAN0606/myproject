// ============================================
// Сайт «Башни Ингушетии»
// Авторы: Эжиев А. Р., Арапиев А. Я., Хамхоев М. Р.
// Группа 25, КСИБ г. Назрань
// ============================================

// --------------------------------------------
// 1. Плавная прокрутка по ссылкам меню и кнопке
// --------------------------------------------
document.querySelectorAll('nav a, .btn').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// --------------------------------------------
// 2. Приветствие в консоли для разработчиков
// --------------------------------------------
console.log(
    '%c🏰 Сайт «Башни Ингушетии» успешно загружен!',
    'color: #b8860b; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cАвторы: Эжиев А. Р., Арапиев А. Я., Хамхоев М. Р. | Группа 25, КСИБ г. Назрань',
    'color: #6b4f3a; font-size: 12px;'
);

// --------------------------------------------
// 3. Анимация появления карточек при загрузке
// --------------------------------------------
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
});

// --------------------------------------------
// 4. Анимация появления списка правил
// --------------------------------------------
window.addEventListener('load', () => {
    const rules = document.querySelectorAll('.rules li');
    rules.forEach((rule, index) => {
        rule.style.opacity = '0';
        rule.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            rule.style.transition = 'all 0.4s ease';
            rule.style.opacity = '1';
            rule.style.transform = 'translateX(0)';
        }, 300 + index * 100);
    });
});

// --------------------------------------------
// 5. Анимация появления блока авторов
// --------------------------------------------
window.addEventListener('load', () => {
    const authorBlock = document.querySelector('.author-block');
    if (authorBlock) {
        authorBlock.style.opacity = '0';
        authorBlock.style.transform = 'scale(0.95)';
        setTimeout(() => {
            authorBlock.style.transition = 'all 0.6s ease';
            authorBlock.style.opacity = '1';
            authorBlock.style.transform = 'scale(1)';
        }, 500);
    }
});

// --------------------------------------------
// 6. Подсветка активного раздела при прокрутке
// --------------------------------------------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        link.style.borderBottom = '';
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = '#e0b878';
            link.style.borderBottom = '2px solid #e0b878';
            link.style.paddingBottom = '3px';
        }
    });
});

// --------------------------------------------
// 7. Кнопка «Наверх» — появляется при прокрутке
// --------------------------------------------
const upButton = document.createElement('button');
upButton.innerHTML = '↑';
upButton.id = 'upButton';
upButton.title = 'Наверх';
document.body.appendChild(upButton);

// Стили для кнопки (добавляются через JS)
upButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #b8860b;
    color: white;
    border: 2px solid #e0b878;
    font-size: 24px;
    font-weight: bold;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    transition: all 0.3s ease;
`;

upButton.addEventListener('mouseenter', () => {
    upButton.style.background = '#a0740a';
    upButton.style.transform = 'scale(1.1)';
});

upButton.addEventListener('mouseleave', () => {
    upButton.style.background = '#b8860b';
    upButton.style.transform = 'scale(1)';
});

upButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        upButton.style.display = 'block';
    } else {
        upButton.style.display = 'none';
    }
});

// --------------------------------------------
// 8. Плавное появление заголовков секций
// --------------------------------------------
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section h2').forEach(h2 => {
    h2.style.opacity = '0';
    h2.style.transform = 'translateY(20px)';
    h2.style.transition = 'all 0.6s ease';
    observer.observe(h2);
});

// --------------------------------------------
// 9. Пасхалка — при нажатии на логотип 5 раз
// --------------------------------------------
let logoClicks = 0;
const logo = document.querySelector('header h1');

if (logo) {
    logo.style.cursor = 'pointer';
    logo.addEventListener('click', () => {
        logoClicks++;
        if (logoClicks === 5) {
            alert('🏰 Башни Ингушетии — наследие предков!\n\nАвторы проекта:\n• Эжиев Алихан Рустамович\n• Арапиев Адам Якубович\n• Хамхоев Магомед Рустамович\n\nГруппа 25, КСИБ г. Назрань');
            logoClicks = 0;
        }
    });
}

// --------------------------------------------
// 10. Год в подвале обновляется автоматически
// --------------------------------------------
const footer = document.querySelector('footer p');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace('2025', currentYear);
}
