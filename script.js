document.addEventListener('DOMContentLoaded', function() {
  
    const contactForm = document.getElementById('contact-form');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const mensagemInput = document.getElementById('mensagem');
    const nomeError = document.getElementById('nome-error');
    const emailError = document.getElementById('email-error');
    const mensagemError = document.getElementById('mensagem-error');
    const successMessage = document.getElementById('success-message');
    const backToTopButton = document.getElementById('back-to-top');
    
   
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        resetFormErrors();
        
        let isValid = true;
        
        
        if (nomeInput.value.trim() === '') {
            showError(nomeInput, nomeError, 'Nome é obrigatório');
            isValid = false;
        } else {
            showSuccess(nomeInput);
        }
        
   
        if (emailInput.value.trim() === '') {
            showError(emailInput, emailError, 'E-mail é obrigatório');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, emailError, 'Formato de e-mail inválido');
            isValid = false;
        } else {
            showSuccess(emailInput);
        }
        
        if (mensagemInput.value.trim() === '') {
            showError(mensagemInput, mensagemError, 'Mensagem é obrigatória');
            isValid = false;
        } else if (mensagemInput.value.trim().length < 10) {
            showError(mensagemInput, mensagemError, 'A mensagem deve ter pelo menos 10 caracteres');
            isValid = false;
        } else {
            showSuccess(mensagemInput);
        }
        
        if (isValid) {
            
            successMessage.style.display = 'block';
            successMessage.textContent = `Obrigado pelo contato, ${nomeInput.value}!`;
            
            
            contactForm.reset();
            
            
            nomeInput.classList.remove('success-input');
            emailInput.classList.remove('success-input');
            mensagemInput.classList.remove('success-input');
            
            
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
    
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    
    function showError(input, errorElement, message) {
        input.classList.add('error-input');
        errorElement.textContent = message;
    }
    
    
    function showSuccess(input) {
        input.classList.add('success-input');
    }
    
   
    function resetFormErrors() {
        
        nomeError.textContent = '';
        emailError.textContent = '';
        mensagemError.textContent = '';
        
        
        nomeInput.classList.remove('error-input', 'success-input');
        emailInput.classList.remove('error-input', 'success-input');
        mensagemInput.classList.remove('error-input', 'success-input');
        
        
        successMessage.style.display = 'none';
    }
    
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, 
                    behavior: 'smooth'
                });
            }
        });
    });
});