# demo_landing - Project Structure

## Организовать файловую структуру и семантическую разметку для одностраничного адаптивного лендинга.

написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий. HTML-структура (строго семантичная):

- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит

## Project Structure

PROJECT STRUCTURE DOCUMENT: demo_landing

1. OVERVIEW

This document details the file and directory structure for the "demo_landing" project, a single-page landing page built using semantic HTML, modern CSS (Mobile-first, Flexbox/Grid), and minimal JavaScript.

2. DIRECTORY STRUCTURE

```
demo_landing/
├── .gitignore
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   ├── main.css          // Основной файл стилей
│   │   └── _variables.css    // CSS Custom Properties (цвета, отступы, шрифты)
│   ├── js/
│   │   └── main.js           // Основной JS файл (обработка меню, анимации)
│   ├── img/                  // Изображения и иконки
│   │   ├── logo.svg
│   │   └── hero-banner.webp
│   └── fonts/                // Пользовательские шрифты (если применимо)
│
└── docs/
    └── projectStructure.md   // Данный документ
```

3. FILE AND DIRECTORY EXPLANATIONS

3.1. Root Level

- `index.html`: Главный и единственный HTML-файл лендинга. Содержит полную семантическую структуру согласно требованиям (<header>, <main> с секциями, <footer>).
- `README.md`: Краткое описание проекта, инструкции по запуску и развертыванию (GitHub Pages).
- `.gitignore`: Файл для исключения ненужных файлов и папок из системы контроля версий (например, node_modules, если используется сборщик).

3.2. assets/

Папка для всех статических ресурсов проекта.

3.2.1. assets/css/

- `main.css`: Здесь реализуется вся визуальная стилизация. Структура должна следовать Mobile-first подходу:
  1.  Базовые стили (320px+).
  2.  Стилизация навигации (гамбургер-меню по умолчанию).
  3.  Media queries для планшетов (`@media (min-width: 768px)`).
  4.  Media queries для десктопа (`@media (min-width: 1024px)`).
  - Использование Flexbox/Grid для всех макетов.
  - Применение переменных из `_variables.css`.

- `_variables.css`: Централизованное хранение CSS Custom Properties для обеспечения консистентности:
  - Цвета (Primary, Secondary, Neutral base, Accent).
  - Шкала отступов (Spacing Scale: 1rem, 2rem, 4rem, 8rem).
  - Типографические настройки (base font size, line heights).

3.2.2. assets/js/

- `main.js`: Содержит логику для интерактивных элементов:
  - Управление гамбургер-меню (открытие/закрытие).
  - Реализация карусели для секции Testimonials (если требуется сложная логика, иначе можно использовать только CSS).
  - Инициализация эффектов анимации при скролле (Scroll Reveal).
  - Базовая проверка введенных данных в формах (если применимо).

3.2.3. assets/img/

- Хранит все медиафайлы. Необходимо использовать оптимизированные форматы (например, WebP) и тег `<picture>` в HTML для обеспечения производительности и адаптивности изображений.

3.3. docs/

- `projectStructure.md`: Текущий документ.

4. HTML СЕМАНТИЧЕСКАЯ СТРУКТУРА (index.html)

Главная цель — максимальное использование семантики.

```html
<body>
  <!-- 1. Хедер -->
  <header>
    <nav>
      <div class="logo"><!-- Логотип --></div>
      <button id="hamburger">Меню</button>
      <ul id="main-menu">
        <li><a href="#hero">Главная</a></li>
        <li><a href="#features">Возможности</a></li>
        <!-- ... другие ссылки навигации -->
        <li><a href="#pricing">Тарифы</a></li>
        <li><a href="#cta_bottom" class="cta-button-nav">CTA</a></li>
      </ul>
    </nav>
  </header>

  <!-- 2. Основной контент -->
  <main>
    <!-- Герой. Содержит основной призыв к действию -->
    <section id="hero">
      <!-- ... -->
    </section>

    <!-- Особенности/Преимущества -->
    <section id="features">
      <!-- Можно использовать <article> для независимых блоков преимуществ -->
    </section>

    <!-- О нас -->
    <section id="about">
      <!-- ... -->
    </section>

    <!-- Отзывы/Социальное доказательство -->
    <section id="testimonials">
      <!-- Для карусели JS/CSS -->
    </section>

    <!-- Цены/Предложение -->
    <section id="pricing">
      <!-- ... -->
    </section>

    <!-- Финальный CTA (с якорем) -->
    <section id="cta_bottom">
      <!-- ... -->
    </section>
  </main>

  <!-- 3. Футер -->
  <footer>
    <div class="footer-contacts">
      <!-- Контакты -->
    </div>
    <nav class="footer-links">
      <!-- Вспомогательные ссылки (Политика, Условия) -->
    </nav>
    <div class="copyright">&copy; 2024 Demo Landing. Все права защищены.</div>
  </footer>
</body>
```
