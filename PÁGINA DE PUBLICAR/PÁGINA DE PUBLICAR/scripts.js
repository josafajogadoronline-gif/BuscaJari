// script.js - Código JavaScript para a página de Publicar

document.addEventListener('DOMContentLoaded', () => {
    const uploadBox = document.getElementById('upload-box');
    const fileInput = document.getElementById('file-input');
    const publishForm = document.getElementById('publish-form');
    const messageTextarea = document.getElementById('message');

    // Clique no box de upload para abrir o seletor de arquivo
    uploadBox.addEventListener('click', () => {
        fileInput.click();
    });

    // Quando um arquivo é selecionado, atualize o texto
    fileInput.addEventListener('change', (event) => {
        const fileName = event.target.files[0]?.name || 'Nenhum arquivo selecionado';
        uploadBox.querySelector('p').textContent = fileName;
    });

    // Validação e envio do formulário (exemplo client-side)
    publishForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const file = fileInput.files[0];
        const message = messageTextarea.value.trim();

        if (!file) {
            alert('Por favor, adicione um arquivo.');
            return;
        }

        if (message.length === 0) {
            alert('Por favor, adicione uma mensagem.');
            return;
        }

        // Simule o envio (como não há backend, use console.log)
        console.log('Arquivo:', file.name);
        console.log('Mensagem:', message);
        alert('Publicação enviada com sucesso! (Simulação)');
        
        // Limpe o formulário
        fileInput.value = '';
        messageTextarea.value = '';
        uploadBox.querySelector('p').textContent = 'Adicionar um arquivo';
    });
});
``````javascript
// scripts.js

// Para a página de Publicar: Manipular o upload de arquivo
document.addEventListener('DOMContentLoaded', function() {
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
});

// Para a página de Entrar/Cadastrar: Validações básicas
document.addEventListener('DOMContentLoaded', function() {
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

// Navegação: Adicionar classe active ao link atual (baseado na URL)
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });
});