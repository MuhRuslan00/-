# demo_landing - Product Requirements Document

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## Product Requirements Document
# Product Requirements Document (PRD) for demo\_landing

## 1. Introduction and Goals

### 1.1 Project Overview
The goal of this project, \"demo\_landing,\" is to create a high-quality, single-page marketing landing page utilizing modern HTML5, CSS3, and JavaScript technologies. The design must be fully responsive, prioritizing the mobile-first approach, while adhering strictly to semantic HTML standards. The content and functionality will be designed to serve as an informational portal for Russian advertisers and webmasters.

### 1.2 Business Goals
1. Provide a clear, professional online presence for reporting and PR purposes.
2. Clearly present the core value proposition (implied by the structure: Hero, Features, Offer).
3. Capture interest from the target audience (Advertisers and Webmasters in Russia).

### 1.3 Success Metrics
* Successful rendering across major desktop and mobile browsers.
* Adherence to the specified semantic structure.
* Smooth, bug-free navigation and required JavaScript interactions (scroll animations, carousel).
* Visual fidelity matching the provided Figma design (once available).

## 2. Target Audience and Use Cases

### 2.1 Target Audience
* **Primary:** Advertisers and Webmasters based in Russia.
* **Tone:** Professional, direct, and data-informed (though actual data content is TBD, the presentation must support this).

### 2.2 Primary Use Cases
1. **Information Gathering:** Users quickly scan the page to understand the service/product offering.
2. **Navigation:** Users utilize the header navigation to jump to specific sections (e.g., Pricing or Features).
3. **Mobile Interaction:** Users browse the site on smartphones, requiring a functional hamburger menu and optimized layouts.
4. **Reviewing Social Proof:** Users check testimonials or social proof sections.

## 3. Feature Requirements

### 3.1 Core Structure and Semantics (Mandatory)
The HTML structure must strictly follow these semantic rules:
*   **Header:** Must contain `<header>`, logo, `<nav>` for main links, and a primary CTA button.
*   **Main Content:** Must be contained within `<main>`.
*   **Sections Sequence (within `<main>`):**
    1.  Hero Section (H1, primary value proposition, main CTA)
    2.  Features/Benefits Section (Structured using `<section>` and potentially `<article>` for distinct feature blocks).
    3.  About Section (Informational).
    4.  Testimonials/Social Proof Section (Must support a carousel/slider functionality).
    5.  Pricing/Offer Section.
    6.  Final CTA Section.
*   **Footer:** Must contain contact information, utility links, and copyright information.
*   **Div Usage:** Minimal. Only use `<div>` when no suitable semantic tag exists (e.g., complex layout wrappers not covered by semantic elements).

### 3.2 Design and Visuals
*   **Source:** Design specifications (colors, typography scale, spacing) will be derived strictly from the provided Figma file.
*   **Typography:** Base font size 16px. Use `rem`/`em` units for scaling. Strict hierarchy (H1-H6) must be implemented.
*   **Color Palette:** Must define CSS Custom Properties for 1 Primary, 1 Secondary, Neutral (Text/Background), and Accent colors.

### 3.3 Responsiveness and Layout (CSS Requirements)
*   **Approach:** Mobile-First. Base styles for 320px+ screens.
*   **Layout Tools:** Mandatory use of Flexbox and CSS Grid. Floats and tables for layout are strictly forbidden.
*   **Container:** A central content wrapper must be implemented with `max-width: 1200px`, `margin: 0 auto`, and necessary horizontal padding on smaller screens.
*   **Image Handling:** All images must be responsive (`max-width: 100%`). Use `<picture>` or `srcset` for image optimization where applicable.

### 3.4 JavaScript Functionality
The following client-side interactions are required:
1.  **Testimonial Carousel:** The Testimonials section must feature a functional, responsive carousel/slider mechanism (JS-driven).
2.  **Scroll Animations:** Elements (e.g., features blocks) should utilize libraries or custom JS for subtle fade-in/slide-in effects upon scrolling into the viewport.
3.  **CTA Handling:** The primary CTA button in the `<header>` and throughout the page must use internal anchors (`#anchor-name`) to navigate the user to the relevant section (e.g., Pricing or Contact form).
4.  **Mobile Navigation:** Implementation of a functional "Hamburger Menu" that toggles the visibility of the main navigation links on mobile breakpoints.

### 3.5 Performance and Accessibility (A11y)
*   **Performance:** Utilize CSS variables. Avoid inline styles.
*   **Transitions:** All interactive elements (links, buttons) must have smooth transitions set to `0.3s ease` on hover/focus states.
*   **Accessibility:** Ensure minimum contrast ratio of 4.5:1 for text. Implement visible `focus` states for keyboard navigation. Use `aria-label` where necessary to clarify navigational elements (especially within the hamburger menu).

## 4. Technical Specifications

### 4.1 Technologies
*   **Markup:** HTML5 (Semantic).
*   **Styling:** CSS3 (including Custom Properties, Flexbox, Grid). No preprocessors (Sass/LESS) required unless explicitly decided otherwise during design handoff.
*   **Interactivity:** Vanilla JavaScript (ES6+) or a minimal, lightweight library if required for complex animations/carousel logic.

### 4.2 Hosting and Deployment
*   **Repository:** GitHub.
*   **Deployment Target:** GitHub Pages.

### 4.3 Navigation Mapping (Anchor Targets)
The navigation menu in the `<header>` must link to the following sections via appropriate `id` attributes:

| Navigation Label | Target Section ID (Example) |
| :--- | :--- |
| Главная (Hero) | `#hero` |
| Возможности | `#features` |
| О нас | `#about` |
| Отзывы | `#testimonials` |
| Цены | `#pricing` |
| Контакты/CTA | `#cta-final` |

## 5. Content Requirements (Placeholders)

Content will be generated based on the required structure. Since this is a demo, placeholder text reflecting the target audience (Russian advertisers/webmasters) will be used until final copy is supplied.

*   **Hero:** Strong, value-driven H1 headline.
*   **Features:** 3-5 distinct benefit points.
*   **Testimonials:** At least 3 example testimonials.
*   **Pricing:** A single clear offer or package structure (e.g., Basic/Pro, or a single CTA).

## 6. Out of Scope (Non-Requirements)
*   Backend integration (API calls, database management).
*   Form submission processing (Forms will be visually complete with client-side validation only).
*   Complex 3D or heavy video rendering.
*   Support for browsers older than 3 major versions.
*   Integration with external analytics tools.
<!--  -->
# demo_landing - Tech Stack

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## Tech Stack
## TECHSTACK: demo_landing

### 1. Core Technologies (HTML/CSS/JavaScript)

| Technology | Version/Specification | Justification |
| :--- | :--- | :--- |
| **HTML5** | Latest Semantic Standards | Strict adherence to semantic structure (`<header>`, `<main>`, `<section>`, `<nav>`, etc.) as required for SEO and accessibility. |
| **CSS3** | Modern Features (Flexbox, Grid, Variables) | Foundation for all styling and layout. Mandatory use of Flexbox and Grid for responsive design; avoidance of legacy layout methods (float/table). |
| **Vanilla JavaScript (ES6+)** | Modern JavaScript | Used only for necessary interactivity (e.g., hamburger menu toggle, scroll animations, simple form validation) without heavy frameworks, optimizing load time for an informational landing page. |

### 2. Design and Prototyping

| Technology | Purpose | Justification |
| :--- | :--- | :--- |
| **Figma** | Design Mockups and Specification | Used to define visual identity, component structure, typography scale, and color palette before development begins, ensuring all design requirements are met. |

### 3. Layout and Responsiveness Strategy

| Feature | Implementation Detail | Justification |
| :--- | :--- | :--- |
| **Layout Engine** | CSS Grid and Flexbox | Required for building robust, modern, and complex layouts efficiently. Grid for overall page structure; Flexbox for component alignment. |
| **Responsive Approach** | Mobile-First | Styles applied first for the smallest screens (320px+), then enhanced for tablets (768px+) and desktops (1024px+) using `min-width` media queries. |
| **Containerization** | Centered Content Wrapper | Implementation of a max-width container (1200px) with `margin: 0 auto` and side padding to maintain readability on large screens. |
| **Units** | `rem` and `em` for Typography/Spacing | Ensures scalability and respects user accessibility settings (browser font size preferences). |
| **Mobile Navigation** | Hamburger Menu | Required implementation for concise mobile navigation, toggled via Vanilla JS. |

### 4. Styling Methodology

| Concept | Implementation Detail | Justification |
| :--- | :--- | :--- |
| **CSS Variables** | CSS Custom Properties | Used extensively for defining the color scheme (primary, secondary, neutrals), spacing scale (1rem, 2rem, etc.), and typography defaults. Enhances maintainability and theme switching feasibility. |
| **Spacing** | Defined Scale (e.g., 1rem, 2rem, 4rem, 8rem) | Ensures visual rhythm and consistent vertical rhythm across all sections. |
| **Interactions** | `transition: 0.3s ease;` | Applied to interactive elements (links, buttons) for smooth, non-disruptive visual feedback on hover/focus. |

### 5. Interactivity (JavaScript Functionality)

| Functionality | Implementation Method | Justification |
| :--- | :--- | :--- |
| **Navigation** | DOM Manipulation (Toggle Class) | Toggling the visibility of the mobile navigation menu. |
| **Scroll Effects** | Intersection Observer API (Recommended) | Used for triggering class additions (e.g., fade-in effects) when sections enter the viewport, enhancing perceived performance over traditional scroll listeners. |
| **Testimonials** | Simple JS Carousel | Implementation of a rotating/sliding testimonial block using DOM manipulation and appropriate timing functions. |
| **Form Validation** | Native Browser Validation + Basic JS Checks | Client-side checks for required fields and format integrity before any potential submission hook (though no backend integration is planned). |

### 6. Deployment and Hosting

| Platform | Configuration | Justification |
| :--- | :--- | :--- |
| **GitHub Pages** | Static Site Hosting | The simplest and most cost-effective method for deploying purely static HTML/CSS/JS content, aligning with the project's informational nature. |
| **Version Control** | Git | Standard practice for tracking changes, collaborating (if necessary), and serving as the source for GitHub Pages deployment. |

### 7. Accessibility (A11y) Considerations

| Standard | Implementation Detail | Justification |
| :--- | :--- | :--- |
| **Semantic HTML** | Strict adherence to structure | Primary accessibility measure; ensures screen readers correctly interpret content hierarchy. |
| **Focus States** | Visible `:focus` outlines | Ensures keyboard navigators can clearly track where they are on the page. |
| **Color Contrast** | Minimum 4.5:1 ratio | Verified against the Figma design specifications for text against background colors. |
| **Navigation Linking** | Anchor Links (`#id`) | CTA buttons and navigation links must correctly point to corresponding sections within the single-page layout. |
<!-- структура проекта -->
# demo_landing - Project Structure

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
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
│   │   ├── main.css          // Основной файл стилей, следует Mobile-first принципу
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

*   `index.html`: Главный и единственный HTML-файл лендинга. Содержит полную семантическую структуру согласно требованиям (<header>, <main> с секциями, <footer>).
*   `README.md`: Краткое описание проекта, инструкции по запуску и развертыванию (GitHub Pages).
*   `.gitignore`: Файл для исключения ненужных файлов и папок из системы контроля версий (например, node_modules, если используется сборщик).

3.2. assets/

Папка для всех статических ресурсов проекта.

3.2.1. assets/css/

*   `main.css`: Здесь реализуется вся визуальная стилизация. Структура должна следовать Mobile-first подходу:
    1.  Базовые стили (320px+).
    2.  Стилизация навигации (гамбургер-меню по умолчанию).
    3.  Media queries для планшетов (`@media (min-width: 768px)`).
    4.  Media queries для десктопа (`@media (min-width: 1024px)`).
    *   Использование Flexbox/Grid для всех макетов.
    *   Применение переменных из `_variables.css`.

*   `_variables.css`: Централизованное хранение CSS Custom Properties для обеспечения консистентности:
    *   Цвета (Primary, Secondary, Neutral base, Accent).
    *   Шкала отступов (Spacing Scale: 1rem, 2rem, 4rem, 8rem).
    *   Типографические настройки (base font size, line heights).

3.2.2. assets/js/

*   `main.js`: Содержит логику для интерактивных элементов:
    *   Управление гамбургер-меню (открытие/закрытие).
    *   Реализация карусели для секции Testimonials (если требуется сложная логика, иначе можно использовать только CSS).
    *   Инициализация эффектов анимации при скролле (Scroll Reveal).
    *   Базовая проверка введенных данных в формах (если применимо).

3.2.3. assets/img/

*   Хранит все медиафайлы. Необходимо использовать оптимизированные форматы (например, WebP) и тег `<picture>` в HTML для обеспечения производительности и адаптивности изображений.

3.3. docs/

*   `projectStructure.md`: Текущий документ.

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
        <div class="copyright">
            &copy; 2024 Demo Landing. Все права защищены.
        </div>
    </footer>
</body>
```
<!-- проектирование схемы -->
# demo_landing - Schema Design

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## Schema Design
SCHEMADESIGN: demo_landing (Веб-лендинг)

1. ОБЗОР И СТРУКТУРА ДАННЫХ

Поскольку проект представляет собой одностраничный лендинг, основная часть информации фиксирована и представлена непосредственно в HTML/CSS. База данных (СУБД) не предполагается для данного этапа. Однако, для обеспечения динамичности и сбора обратной связи (например, через формы), мы определяем минимальную структуру данных, которая может использоваться в JavaScript или при будущей интеграции с бэкендом.

2. МОДЕЛИ ДАННЫХ (Логическая структура)

Для целей данного лендинга, мы моделируем две основные сущности: Конфигурация Лендинга и Элементы Обратной Связи (например, отправка данных из CTA-форм).

2.1. КОНФИГУРАЦИЯ_ЛЕНДИНГА (Константы, используемые JS/CSS)

Эта модель описывает статические данные, которые могут быть изменены через конфигурационный файл (например, JS объект) без прямого изменения HTML-структуры.

| Поле | Тип данных | Описание | Заметки |
| :--- | :--- | :--- | :--- |
| `CONFIG_ID` | INT | Первичный ключ (для унификации) | PK |
| `LOGO_SRC` | STRING | Путь к файлу логотипа | Адаптивные изображения (srcset) |
| `NAV_LINKS` | JSON/ARRAY | Список навигационных пунктов и их якоря | {'text': 'Features', 'target': '#features'} |
| `PRIMARY_COLOR` | STRING | HEX/CSS Variable для основного цвета | --color-primary |
| `SECONDARY_COLOR` | STRING | HEX/CSS Variable для вторичного цвета | --color-secondary |
| `HERO_TITLE` | STRING | Заголовок секции Hero | |
| `HERO_SUBTEXT` | STRING | Подзаголовок секции Hero | |
| `CTA_BUTTON_TEXT` | STRING | Текст главной CTA кнопки | |
| `FOOTER_CONTACTS` | JSON/ARRAY | Контактная информация (Email, Телефон) | |
| `COPYRIGHT_YEAR` | INT | Год копирайта | |

2.2. ФОРМА_ОБРАТНОЙ_СВЯЗИ (Пример для CTA или контактов)

Модель для хранения данных, отправленных пользователями через интерактивные элементы.

| Поле | Тип данных | Описание | Заметки |
| :--- | :--- | :--- | :--- |
| `SUBMISSION_ID` | UUID/INT | Идентификатор записи | PK |
| `SUBMISSION_TIMESTAMP` | DATETIME | Время отправки формы | |
| `USER_NAME` | STRING (Max 100) | Имя пользователя | Обязательно для валидации JS |
| `USER_EMAIL` | STRING (Max 255) | Электронная почта | Обязательно для валидации JS |
| `MESSAGE_BODY` | TEXT | Сообщение (если есть поле для ввода) | Может быть пустым |
| `SOURCE_SECTION` | STRING | Секция, откуда пришла заявка (Hero, Pricing, Footer) | Для аналитики |

3. СХЕМА ВЗАИМОДЕЙСТВИЙ (Связи и Навигация)

Ввиду одностраничной архитектуры, основное взаимодействие — это навигация по якорям (Fragment Identifiers).

3.1. НАВИГАЦИЯ (Внутренние ссылки - `<nav>`)

Все навигационные элементы ссылаются на соответствующие семантические секции в теге `<main>`.

| Название Секции (Якорь) | Семантический Тег HTML | Примечание |
| :--- | :--- | :--- |
| `#hero` | `<section id="hero">` | Стартовая секция |
| `#features` | `<section id="features">` | Описание преимуществ |
| `#about` | `<section id="about">` | Информация о проекте/команде |
| `#testimonials` | `<section id="testimonials">` | Социальное доказательство (возможно, карусель) |
| `#pricing` | `<section id="pricing">` | Тарифы/Предложение |
| `#cta-final` | `<section id="cta-final">` | Финальный призыв к действию |

3.2. МОБИЛЬНАЯ НАВИГАЦИЯ

Гамбургер-меню (реализованное через JS/CSS) должно динамически открывать/закрывать оверлей или сайдбар, содержащий те же самые ссылки на якоря, что и основное меню в `<header>`.

4. СТРУКТУРА ДОКУМЕНТОВ И РЕСУРСОВ

Данные, специфичные для дизайна и производительности, не хранятся в БД, а привязаны к файловой структуре.

| Ресурс | Расположение | Примечание |
| :--- | :--- | :--- |
| Figma Прототип | Внешняя ссылка (предоставляется отдельно) | Источник для CSS переменных и типографики |
| CSS Variables | Корневой `:root` в CSS файле | Управление цветовой схемой и отступами (Spacing Scale) |
| Изображения | `/assets/img/` | Должны использовать `srcset` или `<picture>` для адаптивности |
| Скрипты JS | `/js/` | Обработка каруселей, анимации скролла, валидации форм |

5. ТЕХНИЧЕСКИЕ ТРЕБОВАНИЯ К АДАПТИВНОСТИ (Schema-Driven Styling)

Стилизация жестко привязана к Mobile-First подходу, где все значения по умолчанию (без media queries) соответствуют мобильным экранам (до 768px).

*   **Контейнер:** `max-width: 1200px; margin: 0 auto; padding: 0 1rem;` (базовое значение для padding).
*   **Типографика:** Базовый `font-size: 16px;`. Масштабирование заголовков (H1-H6) должно осуществляться через `rem` с учетом брейкпоинтов для обеспечения читаемости на мобильных устройствах.
*   **Layout:** Применение Flexbox и Grid для секций. Переход к многоколоночным макетам (Grid) происходит на брейкпоинте планшета (768px+).
*   **Анимации:** `transition: all 0.3s ease;` применяется ко всем интерактивным элементам (кнопки, ссылки).
<!-- пользовательский сценарий -->
# demo_landing - User Flow

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## User Flow
USERFLOW DOCUMENTATION: demo_landing

1. OVERVIEW AND SCOPE
This document details the primary user flows for the demo_landing project, a single-page website designed for desktop and mobile viewing, targeting Russian advertisers and webmasters. The primary goal is informational delivery. The structure strictly adheres to semantic HTML principles.

2. USER PERSONAS (Implied)
A1: Advertiser seeking quick information about services/reporting. (Goal: Navigate quickly to Pricing/CTA).
A2: Webmaster researching technical details/PR. (Goal: Review Features, About, and Testimonials).

3. CORE USER FLOWS

3.1. Flow 1: Initial Landing and Information Gathering

**Step 1: Entry Point (URL Load)**
*   **Action:** User accesses the landing page URL (Desktop or Mobile).
*   **System Response:** Page loads. Mobile: Hamburger menu is closed by default. Desktop: Navigation is fully visible.
*   **Key Element Focus:** Hero Section (H1, primary value proposition).

**Step 2: Primary Navigation**
*   **Action:** User scans the header and decides where to go.
*   **Interaction (Desktop):** Clicks an item in the `<nav>` menu (e.g., "Features," "Pricing").
*   **Interaction (Mobile):** Clicks the hamburger icon. Menu slides open/appears. User selects the desired section anchor link.
*   **System Response:** Smooth scroll (CSS transition) to the corresponding `<section>` anchor point (e.g., #features, #pricing).

**Step 3: Content Review**
*   **Action:** User reviews sequential content sections: Hero -> Features -> About -> Testimonials.
*   **Interaction:** Vertical scrolling.
*   **System Response:** Scroll-triggered animations (if implemented, as per JS requirements) enhance engagement as sections enter the viewport. Testimonials might use a JS-driven carousel.

**Step 4: Social Proof/Trust Building**
*   **Action:** User reviews the Testimonials section.
*   **Interaction:** User interacts with the carousel controls (if present) or simply reads the displayed reviews.
*   **System Response:** Carousel advances or highlights the active slide.

**Step 5: Decision Point (Pricing/Offer)**
*   **Action:** User lands on the Pricing/Offer section.
*   **Interaction:** Compares available options.

**Step 6: Conversion Attempt (Primary CTA)**
*   **Action:** User decides to proceed (e.g., wants to inquire or sign up).
*   **Interaction (In-page CTA):** Clicks the main CTA button located in the header or within the dedicated CTA section (both point to the same internal anchor, likely a contact form or sign-up trigger).
*   **System Response:** Smooth scroll to the final relevant section (usually a dedicated CTA section containing a form, or potentially triggering a modal if forms are complex).

3.2. Flow 2: Direct Conversion via Header CTA (Desktop Priority)

**Step 1: Entry Point**
*   **Action:** User lands on the page knowing their goal.

**Step 2: Direct Action**
*   **Interaction (Desktop):** Clicks the highly visible CTA button in the `<header>`.
*   **Interaction (Mobile):** Clicks the CTA button in the opened navigation menu.
*   **System Response:** Immediate smooth scroll to the final conversion point (e.g., #contact-form section).

**Step 3: Form Interaction (Example: Contact Form)**
*   **Action:** User fills out the required fields in the form (e.g., Name, Email, Message).
*   **Interaction:** Typing input, focus/blur events.
*   **System Response:** On input, basic JS validation checks format (e.g., email regex). If validation fails, inline error messages appear (Accessibility: aria-invalid updated).

**Step 4: Submission**
*   **Action:** User clicks "Submit."
*   **Interaction:** Clicks the final submission button.
*   **System Response:** If all client-side validation passes, the button may show a loading state (transition). Upon successful (simulated/actual) submission, a success message replaces the form, or a confirmation modal opens. If validation fails, specific field errors are highlighted.

4. INTERACTION PATTERNS & DESIGN CONSIDERATIONS

| Element | Desktop Interaction | Mobile Interaction | Semantic/JS Note |
| :--- | :--- | :--- | :--- |
| **Navigation Menu** | Static, horizontal list in `<nav>`. | Hidden by default. Activated by Hamburger icon (JS required for toggle). | Must use `aria-expanded` on the hamburger toggle button. |
| **Section Scrolling** | Standard browser scroll. | Standard browser scroll. | Anchor links are used for internal navigation consistency. |
| **CTA Button (Header)** | Always visible. Uses hover transition. | Visible in header if space allows, or prominently within the opened mobile menu. | Points to internal anchor (e.g., `#cta-final`). |
| **Testimonials** | Static display or simple rotation if not carousel. | JS Carousel required for viewability due to screen size constraints. | Carousel interactions must be accessible (keyboard navigation/swiping). |
| **Animations** | Fade-in/slide-up on scroll entry. | Smoother, less aggressive animations due to performance considerations on mobile. | Uses CSS transitions (`0.3s ease`). |
| **Footer Links** | Standard click through. | Standard click through. | Focus states crucial for accessibility on all interactive elements. |

5. LAYOUT CONSIDERATIONS (Driven by Mobile-First)

*   **Mobile (320px+):** Single-column layout prioritized. Vertical rhythm enforced via 1rem/2rem spacing scale. Hero image optimized via `<picture>`. Navigation collapsed.
*   **Tablet (768px+):** Layout may begin to introduce 2-column grids in sections like Features, using CSS Grid where appropriate.
*   **Desktop (1024px+):** Full horizontal navigation. Content centered within the `max-width: 1200px` container. Complex multi-column layouts enabled via Flexbox/Grid.
<!-- руководство по стилю -->
# demo_landing - Styling Guidelines

## Project Description
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## Styling Guidelines
# STYLING GUIDELINES DOCUMENT: demo_landing

This document outlines the visual design specifications, styling principles, and component guidelines for the demo_landing project. It ensures consistency across desktop and mobile versions, adhering to established design standards derived from Figma mockups and project requirements.

## 1. Design System Foundation

### 1.1 Color Palette

Colors are defined using CSS Custom Properties for easy management and theming.

| Role | Name (Variable) | Hex Value | Usage Notes |
| :--- | :--- | :--- | :--- |
| Primary | --color-primary | [Insert Figma Primary Color] | Main branding color. Used for primary CTAs, active links, primary headers. |
| Secondary | --color-secondary | [Insert Figma Secondary Color] | Accent color for secondary elements, subtle highlights, background variation. |
| Accent/CTA | --color-accent | [Insert Figma Accent Color] | High-contrast color for important actions (e.g., CTA button background). |
| Neutral Dark | --color-text-dark | #111111 | Primary body text, main headings (ensure > 4.5:1 contrast). |
| Neutral Medium | --color-text-medium | #555555 | Secondary text, labels, footer links. |
| Neutral Light | --color-text-light | #FFFFFF | Text color used on dark/primary backgrounds. |
| Background Primary | --color-bg-primary | #F9F9F9 | Main page background. |
| Background Secondary | --color-bg-secondary | #EFEFEF | Section backgrounds (e.g., features block). |
| Border/Separator | --color-border | #DDDDDD | Light dividers and input borders. |

### 1.2 Typography System

The base font size is set to 16px, with all scalable units based on relative units (rem) to respect user accessibility settings.

**Base Font:** [Specify Font Family from Figma, e.g., Roboto, Inter]

| Element | Scale (H1-H6) | Desktop Size (px) | Mobile Size (px) | Weight | Line Height (em) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Body Text | N/A | 16px | 15px | 400 | 1.5 |
| Small Text | N/A | 14px | 13px | 400 | 1.4 |
| H1 (Hero) | H1 | 48px - 60px | 32px - 38px | 700 | 1.1 |
| H2 (Section Titles) | H2 | 36px | 28px | 700 | 1.2 |
| H3 | H3 | 28px | 24px | 600 | 1.3 |
| H4 | H4 | 22px | 20px | 600 | 1.3 |
| H5 | H5 | 18px | 17px | 500 | 1.4 |
| H6 | H6 | 16px | 16px | 500 | 1.5 |

**Implementation:**
*   Use `rem` for font sizes and vertical spacing.
*   `h1` must be used once per page (usually in the Hero section).
*   Headings must clearly reflect the document outline structure.

### 1.3 Spacing and Layout

A unified scale based on `1rem` (16px) is used for vertical rhythm and padding/margins.

| Scale Unit | Value (rem) | Use Case |
| :--- | :--- | :--- |
| S1 | 0.5rem | Small gaps, internal padding. |
| S2 | 1rem | Standard padding, vertical rhythm between paragraphs/items. |
| S3 | 2rem | Section internal padding, larger element gaps. |
| S4 | 4rem | Major section padding (top/bottom). |
| S5 | 8rem | Very large vertical gaps, major container separation. |

**Container Layout:**
All primary content sections (`<section>`) will be constrained within a centered container for readability.
```css
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding-left: 1rem; /* Mobile padding baseline */
    padding-right: 1rem; /* Mobile padding baseline */
}

/* Desktop adjustments for container padding */
@media (min-width: 1024px) {
    .container {
        padding-left: 2rem;
        padding-right: 2rem;
    }
}
```

## 2. UI/UX Principles and Component Styling

### 2.1 Responsive Strategy (Mobile-First)

The primary focus is on mobile experience (320px+). Desktop and tablet layouts are achieved via progressive enhancement using media queries.

*   **Mobile (Base Styles):** Single-column layouts, generous vertical spacing, large touch targets (min 44x44px for interactive elements). Hamburger menu implementation for navigation.
*   **Tablet (min-width: 768px):** Transition to two-column layouts where appropriate (e.g., features), simplified navigation if the hamburger is removed.
*   **Desktop (min-width: 1024px):** Full multi-column layouts using Flexbox/Grid, expanded navigation bar.

### 2.2 Layout Techniques

*   **Flexbox:** Used for alignment within components (e.g., navigation bar, card layouts).
*   **CSS Grid:** Used for major section layouts where complex alignment or true 2D structure is required (e.g., pricing table, feature grids).
*   **No `float` or `table` layout allowed.**

### 2.3 Interactive Elements

#### Buttons (CTA)

Buttons must use `:hover`, `:focus`, and `:active` states. Transitions must be smooth (0.3s ease).

*   **Primary CTA (High Contrast):** Background: `var(--color-accent)`. Text: `var(--color-text-light)`.
    *   `:hover`: Slightly darker shade of accent color or subtle scale transform.
    *   `:focus`: Standard focus ring (2px solid `var(--color-primary)`).
*   **Secondary Buttons (Links):** Transparent background, `var(--color-primary)` text color.

#### Links (Text)

*   Default state: Underlined or color-coded using `var(--color-primary)`.
*   `:hover`: Text color shifts to `var(--color-text-dark)` and/or a subtle `transform: translateY(-1px)` if appropriate for context.
*   **Accessibility:** Ensure links are clearly distinguishable from body text, especially when not using underline by default (though underlining on hover is recommended).

### 2.4 Imagery and Media

All images must be responsive:
```css
img, video {
    max-width: 100%;
    height: auto;
    display: block; /* Prevents extra space below inline images */
}
```
Use the `<picture>` element where necessary for performance optimization, delivering appropriately sized assets for mobile vs. desktop views.

### 2.5 Section-Specific Styling Notes

1.  **Header/Navigation:**
    *   Must implement the **Hamburger Menu** behavior for mobile via JavaScript toggling the visibility of the main navigation links (`<nav>`).
    *   CTA button must remain visible alongside the logo on mobile.
2.  **Hero Section:**
    *   Typography must be immediately impactful (H1, contrasting text color against background).
    *   Layout should prioritize the main headline and CTA on mobile.
3.  **Features/Benefits:**
    *   Use Grid/Flexbox to display items in 1 column (mobile) switching to 2 or 3 columns (desktop).
    *   Icons/Illustrations must be clear and scale well.
4.  **Testimonials/Social Proof:**
    *   Must utilize the JavaScript-driven **carousel/slider** functionality for presentation on all viewports, preventing excessive vertical scrolling.
5.  **Pricing/Offer:**
    *   If multiple tiers exist, use a comparison layout (Grid or Flexbox).
    *   The primary recommended plan must be visually emphasized using `var(--color-primary)` or a distinct background shade.

### 2.6 Accessibility (A11Y) Standards

*   **Contrast:** All text/background color combinations must meet WCAG 2.1 AA compliance (minimum 4.5:1 contrast ratio). Tools will be used to verify the palette colors defined in 1.1.
*   **Focus States:** Explicit and visible `:focus` styles are mandatory for all interactive elements (buttons, links, form inputs).
*   **Semantic HTML:** The structure defined in the requirements (Header, Main, Section, Footer) is the backbone of accessibility and should be styled appropriately (e.g., section backgrounds defining visual separation).

### 2.7 Performance Considerations

*   **Variables:** All styling relies on CSS Custom Properties to reduce file size and improve maintainability.
*   **Animations:** Keep CSS transitions minimal (0.3s) and avoid expensive properties (e.g., box-shadow, transforms) in large loops or overuse. Only use planned, controlled animations (e.g., hover, scroll-triggered effects).
*   **No Inline Styles:** All styling must be managed via class names in external or embedded CSS.
