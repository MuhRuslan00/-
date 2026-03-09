(function() {
  'use strict';
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenu);
    document.addEventListener('DOMContentLoaded', initFormValidation);
    document.addEventListener('DOMContentLoaded', initPartnersMarquee);
    document.addEventListener('DOMContentLoaded', initFeatures);
  } else {
    initMenu();
    initFormValidation();
    initPartnersMarquee();
    initFeatures();
  }
  
  // Управление мобильным меню.
  function initMenu() {
    const toggle = document.querySelector('.header__burger');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.querySelector('.mobile-menu__overlay');
    
    if (!toggle || !mobileMenu || !overlay) return;
    
    toggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);
    document.addEventListener('keydown', onKeydown);
    
    function toggleMenu() {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      const newState = !isExpanded;
      
      toggle.setAttribute('aria-expanded', newState);
      mobileMenu.setAttribute('aria-hidden', !newState);
      overlay.setAttribute('aria-hidden', !newState);
    }
    
    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      overlay.setAttribute('aria-hidden', 'true');
    }
    
    function onKeydown(e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    }
  }

  // Валидация лид-формы и подсветка ошибок.
  function initFormValidation() {
    const form = document.querySelector('.lead-form__form');
    if (!form) return;

    const nameField = form.querySelector('#name');
    const emailField = form.querySelector('#email');
    const directionField = form.querySelector('#direction');
    const phoneField = form.querySelector('#phone');
    const messageField = form.querySelector('#message');
    const privacyCheckbox = form.querySelector('#privacy');
    const submitBtn = form.querySelector('.lead-form__submit');

    if (!nameField || !emailField || !directionField || !privacyCheckbox || !submitBtn) {
      return;
    }

    let hasInteracted = false;
    let nameTouched = false;
    const buttonError = document.createElement('span');
    buttonError.className = 'lead-form__submit-error';
    buttonError.textContent = 'Введите корректные данные';
    submitBtn.insertAdjacentElement('afterend', buttonError);

    const emailRegex =
      /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

    submitBtn.disabled = false;

    function ensureFieldError(group) {
      let errorEl = group.querySelector('.field__error');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'field__error';
        errorEl.textContent = 'Это обязательное поле';
        group.appendChild(errorEl);
      }
      return errorEl;
    }

    function setFieldError(field, show, message) {
      const group = field.closest('.field');
      if (!group) return;
      const errorEl = ensureFieldError(group);
      if (message) {
        errorEl.textContent = message;
      }
      if (show) {
        group.classList.add('field--error');
      } else {
        group.classList.remove('field--error');
      }
    }

    function validateField(field, showError) {
      let valid = true;

      if (field === nameField) {
        const value = field.value.trim();
        const isLengthValid = value.length >= 3 && value.length <= 20;
        const isAllowedChars =
          /^[A-Za-zА-Яа-яЁё0-9\s\-.,'\"«»()&/]+$/.test(value);
        valid = isLengthValid && isAllowedChars;
      } else if (field === emailField) {
        const value = field.value.trim();
        valid = emailRegex.test(value);
        if (!valid && showError) {
          const message = value.length === 0
            ? 'Это обязательное поле'
            : 'Введите корректные данные';
          setFieldError(field, true, message);
          return false;
        }
      } else if (field === directionField) {
        valid = field.value.trim().length > 0;
      }

      if (!valid && showError) {
        setFieldError(field, true, 'Это обязательное поле');
      } else {
        setFieldError(field, false);
      }

      return valid;
    }

    function ensureCheckboxError(wrapper) {
      let errorEl = wrapper.querySelector('.checkbox__error');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'checkbox__error';
        errorEl.textContent = 'Это обязательное поле';
        wrapper.appendChild(errorEl);
      }
      return errorEl;
    }

    function setCheckboxError(show) {
      const wrapper = privacyCheckbox.closest('.checkbox');
      if (!wrapper) return;
      const errorEl = ensureCheckboxError(wrapper);
      if (show) {
        wrapper.classList.add('checkbox--error');
        errorEl.style.display = 'inline-block';
      } else {
        wrapper.classList.remove('checkbox--error');
        errorEl.style.display = 'none';
      }
    }

    function isFormValid() {
      return (
        validateField(nameField, false) &&
        validateField(emailField, false) &&
        validateField(directionField, false) &&
        privacyCheckbox.checked
      );
    }

    function updateSubmitState() {
      if (!hasInteracted) {
        submitBtn.disabled = false;
        buttonError.classList.remove('is-visible');
        return;
      }
      submitBtn.disabled = !isFormValid();
      if (submitBtn.disabled) {
        buttonError.classList.add('is-visible');
      } else {
        buttonError.classList.remove('is-visible');
      }
    }

    function updateNameErrorOnProgress() {
      const nameValue = nameField.value.trim();
      const otherTouched =
        emailField.value.trim().length > 0 ||
        directionField.value.trim().length > 0 ||
        privacyCheckbox.checked;

      if (otherTouched) {
        setFieldError(nameField, !validateField(nameField, false));
      } else if (!nameValue) {
        setFieldError(nameField, false);
      }
    }

    function updateEmailErrorOnProgress() {
      const emailValue = emailField.value.trim();
      const otherTouched =
        nameField.value.trim().length > 0 ||
        directionField.value.trim().length > 0 ||
        privacyCheckbox.checked;

      if (otherTouched) {
        validateField(emailField, true);
      } else if (!emailValue) {
        setFieldError(emailField, false);
      }
    }

    function enforceNameRequiredOnOtherFocus() {
      if (!nameTouched) return;
      if (nameField.value.trim().length === 0) {
        validateField(nameField, true);
      }
    }

    nameField.addEventListener('focus', () => {
      nameTouched = true;
    });
    nameField.addEventListener('blur', () => {
      hasInteracted = true;
      validateField(nameField, true);
      updateSubmitState();
    });
    nameField.addEventListener('input', () => {
      hasInteracted = true;
      const hasValue = nameField.value.trim().length > 0;
      validateField(nameField, hasValue);
      updateSubmitState();
    });

    emailField.addEventListener('focus', () => {
      enforceNameRequiredOnOtherFocus();
    });
    emailField.addEventListener('blur', () => {
      hasInteracted = true;
      validateField(emailField, true);
      updateSubmitState();
    });
    emailField.addEventListener('input', () => {
      hasInteracted = true;
      validateField(emailField, false);
      updateSubmitState();
      updateEmailErrorOnProgress();
    });

    directionField.addEventListener('focus', () => {
      enforceNameRequiredOnOtherFocus();
    });
    directionField.addEventListener('blur', () => {
      hasInteracted = true;
      validateField(directionField, true);
      updateSubmitState();
    });

    if (phoneField) {
      phoneField.addEventListener('focus', () => {
        enforceNameRequiredOnOtherFocus();
      });
    }

    if (messageField) {
      messageField.addEventListener('focus', () => {
        enforceNameRequiredOnOtherFocus();
      });
    }
    directionField.addEventListener('change', () => {
      hasInteracted = true;
      validateField(directionField, false);
      updateSubmitState();
      updateNameErrorOnProgress();
      updateEmailErrorOnProgress();
    });

    privacyCheckbox.addEventListener('change', () => {
      hasInteracted = true;
      setCheckboxError(!privacyCheckbox.checked);
      updateSubmitState();
      updateNameErrorOnProgress();
      updateEmailErrorOnProgress();
    });

    emailField.addEventListener('input', () => {
      updateNameErrorOnProgress();
    });

    form.addEventListener('submit', (e) => {
      if (!isFormValid()) {
        e.preventDefault();
        hasInteracted = true;
        validateField(nameField, true);
        validateField(emailField, true);
        validateField(directionField, true);
        setCheckboxError(!privacyCheckbox.checked);
        updateSubmitState();
      }
    });
  }

  // Рендер логотипов партнеров в бегущую строку.
  function initPartnersMarquee() {
    const track = document.getElementById('partners-track');
    if (!track) return;

    const partnerLogos = [
      'img1.png', 'img2.png', 'img3.png', 'img4.png', 'img5.png', 'img6.png',
      'img7.png', 'img8.png', 'img9.png', 'img10.png', 'img11.png', 'img12.png',
      'img13.png', 'img14.png', 'img15.png', 'img16.png', 'img17.png', 'img18.png',
      'img19.png', 'img20.png', 'img21.png', 'img22.png', 'img23.png', 'img24.png',
      'img25.png', 'img26.png', 'img_27.png', 'img28.png'
    ];

    const logosForMarquee = partnerLogos.concat(partnerLogos);
    const fragment = document.createDocumentFragment();

    logosForMarquee.forEach((fileName, index) => {
      const item = document.createElement('div');
      item.className = 'partners__item';
      const img = document.createElement('img');
      img.src = `./img/partners_logo/${fileName}`;
      img.alt = `Партнер ${index % partnerLogos.length + 1}`;
      item.appendChild(img);
      fragment.appendChild(item);
    });

    track.appendChild(fragment);
  }

  // Рендер карточек преимуществ.
  function initFeatures() {
    const grid = document.getElementById('features-grid');
    if (!grid) return;

    const features = [
      {
        title: 'Аналитика в реальном времени',
        text: 'Отслеживайте производительность кампаний с детальной аналитикой и кастомными отчётами.',
        icon: './img/img_advant/img_analitic_1.svg'
      },
      {
        title: 'Автоматизация',
        text: 'Оптимизируйте ставки и управление кампаниями с помощью умных алгоритмов.',
        icon: './img/img_advant/img_avtomatization_1.svg'
      },
      {
        title: 'Интеграция с партнерами',
        text: 'Подключитесь к сотням рекламных сетей и площадок через одну платформу.',
        icon: './img/img_advant/img_integration_1.svg'
      }
    ];

    const fragment = document.createDocumentFragment();

    features.forEach((feature) => {
      const card = document.createElement('article');
      card.className = 'feature-card';

      const icon = document.createElement('img');
      icon.className = 'feature-card__icon';
      icon.src = feature.icon;
      icon.alt = feature.title;

      const title = document.createElement('h3');
      title.className = 'feature-card__title';
      title.textContent = feature.title;

      const text = document.createElement('p');
      text.className = 'feature-card__text';
      text.textContent = feature.text;

      card.appendChild(icon);
      card.appendChild(title);
      card.appendChild(text);
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }
})();
