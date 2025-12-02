// Configuração inicial
document.addEventListener('DOMContentLoaded', function() {
    initializeLogin();
});

function initializeLogin() {
    // Elementos do DOM
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const emailInput = document.getElementById('email');
    
    // Verificar se elementos existem
    if (!loginForm || !togglePassword || !passwordInput || !emailInput) {
        console.error('Elementos do formulário não encontrados!');
        return;
    }
    
    // Configurar toggle de senha
    setupPasswordToggle(togglePassword, passwordInput);
    
    // Configurar envio do formulário
    setupFormSubmit(loginForm, emailInput, passwordInput);
    
    // Configurar botão Google
    setupGoogleLogin();
    
    // Configurar link "Esqueci minha senha"
    setupForgotPassword();
    
    // Preencher email salvo
    loadSavedEmail(emailInput);
    
    // Configurar mensagens
    setupMessageSystem();
}

function setupPasswordToggle(toggleBtn, passwordInput) {
    toggleBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
}

function setupFormSubmit(form, emailInput, passwordInput) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const remember = document.getElementById('remember')?.checked || false;
        
        // Validação básica
        if (!validateForm(email, password)) {
            return;
        }
        
        // Simular login
        simulateLogin(email, password, remember, form);
    });
}

function validateForm(email, password) {
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showMessage('Por favor, digite seu email', 'error');
        return false;
    }
    
    if (!emailRegex.test(email)) {
        showMessage('Por favor, digite um email válido', 'error');
        return false;
    }
    
    // Validar senha
    if (!password) {
        showMessage('Por favor, digite sua senha', 'error');
        return false;
    }
    
    if (password.length < 6) {
        showMessage('A senha deve ter pelo menos 6 caracteres', 'error');
        return false;
    }
    
    return true;
}

function simulateLogin(email, password, remember, form) {
    const submitBtn = form.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Mostrar loading
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...';
    submitBtn.disabled = true;
    
    // Simular requisição ao servidor
    setTimeout(() => {
        // Credenciais de demonstração
        const demoEmail = 'demo@ecotrace.com';
        const demoPassword = 'demo123';
        
        if ((email === demoEmail && password === demoPassword) || 
            (email.includes('@') && password.length >= 6)) {
            
            // Salvar preferência "Lembrar-me"
            if (remember) {
                localStorage.setItem('ecotrace_remember_email', email);
            } else {
                localStorage.removeItem('ecotrace_remember_email');
            }
            
            // Mostrar mensagem de sucesso
            showMessage('Login realizado com sucesso! Redirecionando...', 'success');
            
            // Redirecionar para dashboard após 2 segundos
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
            
        } else {
            // Credenciais inválidas
            showMessage('Email ou senha incorretos. Use: demo@ecotrace.com / demo123', 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }, 1500);
}

function setupGoogleLogin() {
    const googleBtn = document.querySelector('.btn-google');
    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showMessage('Login com Google em desenvolvimento', 'info');
        });
    }
}

function setupForgotPassword() {
    const forgotLink = document.querySelector('.forgot-password');
    if (forgotLink) {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            showForgotPasswordModal();
        });
    }
}

function showForgotPasswordModal() {
    const modalHTML = `
        <div class="modal-overlay" id="forgotPasswordModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Recuperar Senha</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Digite seu email para receber um link de recuperação:</p>
                    <input type="email" id="recoveryEmail" placeholder="seu@email.com">
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary close-modal">Cancelar</button>
                    <button class="btn btn-primary" id="sendRecovery">Enviar Link</button>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar modal ao body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Configurar eventos do modal
    const modal = document.getElementById('forgotPasswordModal');
    const closeBtns = modal.querySelectorAll('.close-modal');
    const sendBtn = modal.querySelector('#sendRecovery');
    
    // Fechar modal
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.remove();
        });
    });
    
    // Fechar ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Enviar recuperação
    sendBtn.addEventListener('click', () => {
        const email = modal.querySelector('#recoveryEmail').value;
        if (email && email.includes('@')) {
            showMessage(`Link de recuperação enviado para ${email}`, 'success');
            modal.remove();
        } else {
            showMessage('Por favor, digite um email válido', 'error');
        }
    });
    
    // Adicionar estilos do modal
    addModalStyles();
}

function addModalStyles() {
    const styles = document.createElement('style');
    styles.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .modal-content {
            background: white;
            border-radius: 16px;
            padding: 30px;
            width: 90%;
            max-width: 400px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .modal-header h3 {
            margin: 0;
            color: #1A365D;
            font-size: 22px;
        }
        
        .close-modal {
            background: none;
            border: none;
            font-size: 24px;
            color: #718096;
            cursor: pointer;
            padding: 0;
        }
        
        .modal-body {
            margin-bottom: 25px;
        }
        
        .modal-body p {
            color: #718096;
            margin-bottom: 15px;
        }
        
        .modal-body input {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #E2E8F0;
            border-radius: 10px;
            font-size: 16px;
        }
        
        .modal-footer {
            display: flex;
            gap: 15px;
            justify-content: flex-end;
        }
        
        .btn-secondary {
            background: #E2E8F0;
            color: #2D3748;
        }
        
        .btn-secondary:hover {
            background: #CBD5E0;
        }
    `;
    document.head.appendChild(styles);
}

function loadSavedEmail(emailInput) {
    const savedEmail = localStorage.getItem('ecotrace_remember_email');
    if (savedEmail) {
        emailInput.value = savedEmail;
        const rememberCheckbox = document.getElementById('remember');
        if (rememberCheckbox) {
            rememberCheckbox.checked = true;
        }
    }
}

function setupMessageSystem() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .message {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 20px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        }
        
        .message-success {
            background: #10B981;
            color: white;
        }
        
        .message-error {
            background: #EF4444;
            color: white;
        }
        
        .message-info {
            background: #3B82F6;
            color: white;
        }
        
        .fa-spinner {
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

function showMessage(text, type = 'info') {
    // Remover mensagens anteriores
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Criar nova mensagem
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    
    // Ícone baseado no tipo
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    messageDiv.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${text}</span>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover após 5 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 300);
    }, 5000);
}

// Garantir que o script execute
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLogin);
} else {
    initializeLogin();
}
