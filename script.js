// ===== SELETORES E CONFIGURAÇÃO =====
const contactModal = document.getElementById('contactModal');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.querySelector('.header');
const formInputs = contactForm.querySelectorAll('input, textarea');

// ===== CONFIGURAÇÃO DO MODAL =====
function openContactModal(event) {
    if (event) event.preventDefault();
    contactModal.classList.add('modal--active');
    document.body.style.overflow = 'hidden';
    // Focus no primeiro input
    setTimeout(() => {
        document.getElementById('inputName').focus();
    }, 100);
}

function closeContactModal() {
    contactModal.classList.remove('modal--active');
    document.body.style.overflow = 'auto';
    contactForm.reset();
    removeAllErrors();
}

// Fecha ao clicar na máscara
document.querySelector('.modal__backdrop').addEventListener('click', closeContactModal);

// Fecha ao pressionar ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('modal--active')) {
        closeContactModal();
    }
});

// ===== VALIDAÇÃO DO FORMULÁRIO =====
const validationRules = {
    nome: {
        validate: (value) => value.length >= 3,
        message: 'Nome deve ter no mínimo 3 caracteres'
    },
    telefone: {
        validate: (value) => /^[\d\s\-\+\(\)]{10,}$/.test(value),
        message: 'Telefone inválido'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Email inválido'
    },
    mensagem: {
        validate: (value) => value.length >= 10,
        message: 'Mensagem deve ter no mínimo 10 caracteres'
    }
};

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const rule = validationRules[fieldName];
    const errorElement = document.querySelector(`[data-field="${fieldName}"]`);

    if (!rule) return true;

    const isValid = rule.validate(value);

    if (!isValid) {
        field.classList.add('form__input--error');
        field.classList.remove('form__input--valid');
        errorElement.textContent = rule.message;
        errorElement.classList.add('form__error--show');
    } else {
        field.classList.remove('form__input--error');
        field.classList.add('form__input--valid');
        errorElement.textContent = '';
        errorElement.classList.remove('form__error--show');
    }

    updateSubmitButton();
    return isValid;
}

function removeAllErrors() {
    formInputs.forEach((input) => {
        input.classList.remove('form__input--error', 'form__input--valid');
        const errorElement = document.querySelector(`[data-field="${input.name}"]`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('form__error--show');
        }
    });
}

function updateSubmitButton() {
    const isFormValid = Array.from(formInputs).every((input) => {
        const value = input.value.trim();
        const rule = validationRules[input.name];
        return !rule || rule.validate(value);
    });

    submitBtn.disabled = !isFormValid;
}

// Event listeners para validação em tempo real
formInputs.forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
        validateField(input);
    });
});

// ===== ENVIO DO FORMULÁRIO =====
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validação final
    let isValid = true;
    formInputs.forEach((input) => {
        if (!validateField(input)) isValid = false;
    });

    if (!isValid) return;

    // Simular envio
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';

    try {
        // Aqui você faria uma requisição POST para seu backend
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({
        //         nome: document.getElementById('inputName').value,
        //         telefone: document.getElementById('inputPhone').value,
        //         email: document.getElementById('inputEmail').value,
        //         mensagem: document.getElementById('inputMessage').value
        //     })
        // });

        // Simulando sucesso por enquanto
        await new Promise((resolve) => setTimeout(resolve, 1500));

        submitBtn.textContent = '✓ Enviado com sucesso!';
        submitBtn.style.backgroundColor = 'var(--cor-secundaria)';

        setTimeout(() => {
            closeContactModal();
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.disabled = false;
        }, 2000);
    } catch (error) {
        submitBtn.textContent = 'Erro ao enviar. Tente novamente.';
        submitBtn.disabled = false;

        setTimeout(() => {
            submitBtn.textContent = originalText;
        }, 3000);
    }
});

// ===== NAVEGAÇÃO ATIVA =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('[data-section]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('data-section');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('nav__link--active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('nav__link--active');
            }
        });
    });
}

updateActiveNavLink();

// ===== EFEITO HEADER AO SCROLL =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        header.style.borderBottomColor = 'var(--cor-border)';
    } else {
        header.style.borderBottomColor = 'transparent';
    }
});

// ===== INICIALIZAR =====
document.addEventListener('DOMContentLoaded', () => {
    updateSubmitButton();
    console.log('✓ Mario & Luigi Landing Page carregada');
});