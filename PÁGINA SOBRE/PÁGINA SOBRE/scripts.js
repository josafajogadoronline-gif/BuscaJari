// scripts.js - Código JavaScript compartilhado

document.addEventListener('DOMContentLoaded', function() {
    // Navegação: Adicionar classe active ao link atual (baseado na URL ou manualmente)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if (link.textContent === 'Sobre') { // Ajuste para detectar a página atual
            link.classList.add('active');
        }
    });

    // Para a página Sobre: Exemplo de interação com o botão (simulação)
    const scheduleButton = document.querySelector('.about-text button');
    if (scheduleButton) {
        scheduleButton.addEventListener('click', function() {
            alert('Agendamento de consulta (simulação).');
            // Aqui você pode adicionar código para abrir um modal ou redirecionar
        });
    }

    // Códigos anteriores para outras páginas...
    // Para a página de Publicar: Manipular o upload de arquivo
    const uploadBox = document.querySelector('.upload-box');
    if (uploadBox) {
        // Criar input de arquivo oculto
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.style.display = 'none';
        uploadBox.appendChild(fileInput);

        // Clique na caixa abre o seletor de arquivo
        uploadBox.addEventListener('click', function() {
            fileInput.click();
        });

        // Atualizar texto quando arquivo for selecionado
        fileInput.addEventListener('change', function() {
            if (fileInput.files.length > 0) {
                const fileName = fileInput.files[0].name;
                uploadBox.querySelector('p').textContent = `Arquivo selecionado: ${fileName}`;
            }
        });
    }

    // Limitar mensagem a 100 caracteres
    const textarea = document.querySelector('textarea');
    if (textarea) {
        textarea.addEventListener('input', function() {
            if (this.value.length > 100) {
                this.value = this.value.substring(0, 100);
            }
        });
    }

    // Manipular envio do formulário (exemplo: alert)
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Publicação enviada com sucesso! (Simulação)');
            // Aqui você pode adicionar código para enviar via AJAX se houver backend
        });
    }

    // Para a página de Entrar/Cadastrar: Validações básicas
    const loginForm = document.querySelector('.login form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            const nameInputs = this.querySelectorAll('.name-fields input');
            const password = this.querySelector('input[type="password"]');
            if (!nameInputs[0].value || !nameInputs[1].value || !password.value) {
                event.preventDefault();
                alert('Preencha todos os campos obrigatórios.');
            }
        });
    }

    const registerForm = document.querySelector('.register form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            const nameInputs = this.querySelectorAll('.name-fields input');
            const email = this.querySelector('input[type="email"]:nth-of-type(1)');
            const confirmEmail = this.querySelector('input[type="email"]:nth-of-type(2)');
            const password = this.querySelector('input[type="password"]:nth-of-type(1)');
            const confirmPassword = this.querySelector('input[type="password"]:nth-of-type(2)');
            const birthdate = this.querySelector('.date-field input');

            if (!nameInputs[0].value || !nameInputs[1].value || !email.value || !confirmEmail.value ||
                !password.value || !confirmPassword.value || !birthdate.value) {
                event.preventDefault();
                alert('Preencha todos os campos obrigatórios.');
                return;
            }

            if (email.value !== confirmEmail.value) {
                event.preventDefault();
                alert('Os e-mails não coincidem.');
                return;
            }

            if (password.value !== confirmPassword.value) {
                event.preventDefault();
                alert('As senhas não coincidem.');
                return;
            }

            if (password.value.length < 6 || !/[a-zA-Z]/.test(password.value) || !/[0-9]/.test(password.value)) {
                event.preventDefault();
                alert('A senha deve ter mais de 6 dígitos alfanuméricos.');
                return;
            }

            // Validação simples de data (dd/mm/aaaa)
            const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;
            if (!datePattern.test(birthdate.value)) {
                event.preventDefault();
                alert('Formato de data inválido. Use dd/mm/aaaa.');
            }
        });
    }
});