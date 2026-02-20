// Функция для главной страницы
function setupMainPage() {
    const alertButton = document.getElementById('alertButton');
    
    if (alertButton) {
        alertButton.addEventListener('click', function() {
            alert('Привет! Это интерактивная кнопка с главной страницы!');
            
            // Меняем текст кнопки после нажатия
            this.textContent = 'Уже нажали!';
            this.style.background = '#28a745';
            
            // Возвращаем исходный текст через 2 секунды
            setTimeout(() => {
                this.textContent = 'Нажми меня';
                this.style.background = '#667eea';
            }, 2000);
        });
    }
}

// Функция для страницы "О нас"
function setupAboutPage() {
    const updateBtn = document.getElementById('updateStatsBtn');
    
    if (updateBtn) {
        updateBtn.addEventListener('click', function() {
            // Генерируем случайные числа для статистики
            const projects = Math.floor(Math.random() * 50) + 100;
            const clients = Math.floor(Math.random() * 30) + 50;
            const years = Math.floor(Math.random() * 5) + 5;
            
            // Анимируем изменение чисел
            animateNumber('projectsCount', projects);
            animateNumber('clientsCount', clients);
            animateNumber('yearsCount', years);
            
            // Меняем текст кнопки
            this.textContent = 'Статистика обновлена!';
            
            setTimeout(() => {
                this.textContent = 'Обновить статистику';
            }, 2000);
        });
    }
}

// Функция для анимации чисел
function animateNumber(elementId, finalNumber) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let currentNumber = parseInt(element.textContent) || 0;
    const increment = finalNumber > currentNumber ? 1 : -1;
    const steps = Math.abs(finalNumber - currentNumber);
    
    if (steps === 0) return;
    
    const interval = setInterval(() => {
        currentNumber += increment;
        element.textContent = currentNumber;
        
        if (currentNumber === finalNumber) {
            clearInterval(interval);
        }
    }, 50 / steps); // Скорость анимации зависит от количества шагов
}

// Функция для анимации появления элементов
function animateOnScroll() {
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach(card => {
        const cardPosition = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (cardPosition < screenPosition) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Функция для создания эффекта печатающегося текста
function typeWriterEffect(element, text, speed = 50) {
    if (!element) return;
    
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Определяем текущую страницу и запускаем соответствующие функции
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('about.html')) {
        setupAboutPage();
        
        // Добавляем эффект печатающегося текста для заголовка
        const aboutTitle = document.querySelector('.about-section h1');
        if (aboutTitle) {
            const originalText = aboutTitle.textContent;
            typeWriterEffect(aboutTitle, originalText, 100);
        }
    } else {
        setupMainPage();
    }
    
    // Общие функции для всех страниц
    
    // Анимация карточек при скролле
    window.addEventListener('scroll', animateOnScroll);
    
    // Подсветка активного пункта меню
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Добавляем класс для анимации карточек при загрузке
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
    });
    
    // Запускаем анимацию для видимых элементов
    setTimeout(animateOnScroll, 100);
    
    console.log('Сайт успешно загружен!');
});

// Добавляем эффект плавного появления страницы
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});