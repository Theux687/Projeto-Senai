// Dashboard EcoTrace - Sistema Completo e Funcional
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard EcoTrace inicializando...');
    initializeDashboard();
});

function initializeDashboard() {
    console.log('Configurando dashboard...');
    
    // Configurações básicas
    setupBasicElements();
    
    // Configurar navegação
    setupNavigation();
    
    // Configurar interações
    setupInteractions();
    
    // Configurar botão de rastreamento
    setupRastreamentoButton();
    
    // Carregar conteúdo inicial (sem loop)
    setTimeout(() => {
        loadContent('overview');
    }, 500);
    
    // Configurar mensagens
    setupMessageSystem();
}

function setupBasicElements() {
    console.log('Configurando elementos básicos...');
    
    // Atualizar data e hora
    updateDateTime();
    
    // Configurar busca
    setupSearch();
    
    // Configurar filtro de data
    setupDateFilter();
    
    // Configurar botões do header
    setupHeaderButtons();
}

function updateDateTime() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    
    const timeStr = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Atualizar no breadcrumb se existir
    const timeElement = document.querySelector('.current-time');
    if (timeElement) {
        timeElement.textContent = `${dateStr} - ${timeStr}`;
    }
    
    // Atualizar a cada minuto
    setTimeout(updateDateTime, 60000);
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim()) {
            performSearch(this.value.trim());
        }
    });
}

function performSearch(query) {
    console.log('Realizando busca por:', query);
    showMessage(`Buscando por: "${query}"`, 'info');
    
    // Simulação de busca
    setTimeout(() => {
        showMessage(`3 resultados encontrados para "${query}"`, 'success');
    }, 800);
}

function setupDateFilter() {
    const periodSelect = document.getElementById('periodSelect');
    if (!periodSelect) return;
    
    periodSelect.addEventListener('change', function() {
        const periodText = this.options[this.selectedIndex].text;
        showMessage(`Período alterado para: ${periodText}`, 'info');
    });
}

function setupHeaderButtons() {
    // Botão Exportar
    const exportBtn = document.querySelector('.btn-icon[title="Exportar"]');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportData);
    }
    
    // Botão Filtrar
    const filterBtn = document.querySelector('.btn-icon[title="Filtrar"]');
    if (filterBtn) {
        filterBtn.addEventListener('click', showFilterModal);
    }
    
    // Botões do footer
    const helpBtn = document.querySelector('.btn-help');
    if (helpBtn) {
        helpBtn.addEventListener('click', () => {
            showMessage('Abrindo ajuda...', 'info');
        });
    }
    
    const feedbackBtn = document.querySelector('.btn-feedback');
    if (feedbackBtn) {
        feedbackBtn.addEventListener('click', showFeedbackModal);
    }
}

function exportData() {
    showMessage('Exportando dados...', 'info');
    
    setTimeout(() => {
        showMessage('Dados exportados com sucesso!', 'success');
        
        // Criar arquivo de exemplo para download
        const data = {
            empresa: "EcoTrace",
            data: new Date().toISOString(),
            metricas: {
                residuos: "3.250 kg",
                energia: "15.2 MWh",
                agua: "2.500 m³",
                eficiencia: "85%"
            }
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ecotrace-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 1000);
}

function showFilterModal() {
    const modalHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Filtros Avançados</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="filter-group">
                    <label>Tipo de Resíduo</label>
                    <select>
                        <option value="all">Todos</option>
                        <option value="hazardous">Perigosos</option>
                        <option value="recyclable">Recicláveis</option>
                        <option value="organic">Orgânicos</option>
                    </select>
                </div>
                
                <div class="filter-group">
                    <label>Status</label>
                    <select>
                        <option value="all">Todos</option>
                        <option value="pending">Pendentes</option>
                        <option value="in-progress">Em Andamento</option>
                        <option value="completed">Concluídos</option>
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary close-modal">Cancelar</button>
                <button class="btn btn-primary" id="applyFilters">Aplicar Filtros</button>
            </div>
        </div>
    `;
    
    showModal('Filtros', modalHTML);
    
    setTimeout(() => {
        const applyBtn = document.getElementById('applyFilters');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                showMessage('Filtros aplicados com sucesso!', 'success');
                closeModal();
            });
        }
    }, 100);
}

function showFeedbackModal() {
    const modalHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Enviar Feedback</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Assunto</label>
                    <input type="text" id="feedbackSubject" placeholder="Digite o assunto" value="Feedback sobre o sistema">
                </div>
                
                <div class="form-group">
                    <label>Mensagem</label>
                    <textarea id="feedbackMessage" rows="4" placeholder="Descreva seu feedback...">Estou gostando muito do sistema EcoTrace!</textarea>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary close-modal">Cancelar</button>
                <button class="btn btn-primary" id="submitFeedback">Enviar Feedback</button>
            </div>
        </div>
    `;
    
    showModal('Feedback', modalHTML);
    
    setTimeout(() => {
        const submitBtn = document.getElementById('submitFeedback');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                showMessage('Feedback enviado com sucesso!', 'success');
                closeModal();
            });
        }
    }, 100);
}

function setupNavigation() {
    console.log('Configurando navegação...');
    
    // Configurar links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Link clicado:', this.getAttribute('href'));
            
            // Remover classe active de todos
            navLinks.forEach(l => {
                l.parentElement.classList.remove('active');
            });
            
            // Adicionar classe active ao clicado
            this.parentElement.classList.add('active');
            
            // Atualizar breadcrumb
            updateBreadcrumb(this);
            
            // Carregar conteúdo
            const target = this.getAttribute('href').substring(1);
            loadContent(target);
            
            // Marcar como visitado
            markAsVisited(this);
        });
    });
    
    // Configurar perfil do usuário
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', showUserProfile);
    }
    
    // Configurar cards da empresa
    const companyCards = document.querySelectorAll('.company-card, .btn-card-action');
    companyCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.stopPropagation();
            const cardType = this.getAttribute('data-card') || 
                           this.getAttribute('data-action') ||
                           this.closest('.company-card')?.getAttribute('data-card');
            
            if (cardType) {
                showCompanyInfo(cardType);
            }
        });
    });
    
    // Configurar colapso da seção da empresa
    const collapseBtn = document.querySelector('.btn-collapse');
    if (collapseBtn) {
        collapseBtn.addEventListener('click', function() {
            const section = document.getElementById('companyInfo');
            const icon = this.querySelector('i');
            
            if (section) {
                section.classList.toggle('collapsed');
                icon.classList.toggle('fa-chevron-up');
                icon.classList.toggle('fa-chevron-down');
            }
        });
    }
    
    // Configurar logout
    const logoutLink = document.querySelector('.logout a');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            showMessage('Saindo do sistema...', 'info');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }
}

function updateBreadcrumb(clickedLink) {
    const pageName = clickedLink.querySelector('span').textContent;
    const breadcrumbActive = document.querySelector('.breadcrumb .active');
    
    if (breadcrumbActive) {
        breadcrumbActive.textContent = pageName;
    }
}

function markAsVisited(link) {
    const statusDot = link.querySelector('.status-dot');
    if (statusDot && !statusDot.classList.contains('visited')) {
        statusDot.classList.add('visited');
    }
}

// FUNÇÃO PRINCIPAL DE CARREGAMENTO DE CONTEÚDO
function loadContent(page) {
    console.log('Carregando conteúdo para:', page);
    
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) {
        console.error('Área de conteúdo não encontrada!');
        return;
    }
    
    // Remover loading se existir
    const loading = contentArea.querySelector('.loading-content');
    if (loading) {
        loading.remove();
    }
    
    // Gerar conteúdo baseado na página
    let contentHTML = '';
    
    switch(page) {
        case 'overview':
            contentHTML = generateOverview();
            break;
        case 'alerts':
            contentHTML = generateAlerts();
            break;
        case 'waste':
            contentHTML = generateWasteTracking();
            break;
        case 'about':
        case 'services':
        case 'contact':
        case 'sustainability':
            contentHTML = generateCompanyDetail(page);
            break;
        default:
            contentHTML = generateDefaultContent(page);
    }
    
    // Inserir conteúdo
    contentArea.innerHTML = contentHTML;
    
    // Configurar eventos do conteúdo carregado
    setTimeout(() => {
        setupContentEvents();
        // Reconfigurar botões de rastreamento
        setupRastreamentoButton();
    }, 100);
}

function generateOverview() {
    return `
        <div class="dashboard-overview">
            <div class="welcome-message">
                <h3>Bem-vindo de volta, Alice!</h3>
                <p>Monitoramento ativo de 4 tipos de resíduos • Sistema online</p>
            </div>
            
            <div class="stats-cards">
                <div class="stat-card">
                    <div class="stat-icon" style="background: #00A859;">
                        <i class="fas fa-recycle"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Resíduos Totais</h3>
                        <p class="stat-value">3.250 kg</p>
                        <p class="stat-change positive">+12% este mês</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon" style="background: #2D5AA0;">
                        <i class="fas fa-bolt"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Energia Economizada</h3>
                        <p class="stat-value">15.2 MWh</p>
                        <p class="stat-change positive">+8% este mês</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon" style="background: #10B981;">
                        <i class="fas fa-tint"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Água Economizada</h3>
                        <p class="stat-value">2.500 m³</p>
                        <p class="stat-change positive">+5% este mês</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon" style="background: #8B5CF6;">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="stat-info">
                        <h3>Eficiência ESG</h3>
                        <p class="stat-value">85%</p>
                        <p class="stat-change positive">+3% este mês</p>
                    </div>
                </div>
            </div>
            
            <div class="recent-activity">
                <h3><i class="fas fa-history"></i> Atividade Recente</h3>
                <div class="activity-list">
                    <div class="activity-item">
                        <div class="activity-icon">
                            <i class="fas fa-recycle"></i>
                        </div>
                        <div class="activity-details">
                            <h4>Resíduos de Papel Coletados</h4>
                            <p>Setor Administrativo • 350 kg</p>
                            <span class="activity-time">Há 2 horas</span>
                        </div>
                    </div>
                    
                    <div class="activity-item">
                        <div class="activity-icon">
                            <i class="fas fa-bolt"></i>
                        </div>
                        <div class="activity-details">
                            <h4>Economia de Energia Detectada</h4>
                            <p>Setor de Produção • 450 kWh</p>
                            <span class="activity-time">Hoje 10:30</span>
                        </div>
                    </div>
                    
                    <div class="activity-item">
                        <div class="activity-icon alert">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="activity-details">
                            <h4>Alerta: Transporte Atrasado</h4>
                            <p>Resíduos Perigosos • 3h de atraso</p>
                            <span class="activity-time">Hoje 09:15</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateAlerts() {
    return `
        <div class="alerts-page">
            <div class="page-header">
                <h3><i class="fas fa-bell"></i> Alertas do Sistema</h3>
                <button class="btn-mark-all-read">
                    <i class="fas fa-check-double"></i> Marcar Todos como Lidos
                </button>
            </div>
            
            <div class="alerts-container">
                <div class="alert-card urgent">
                    <div class="alert-header">
                        <div class="alert-icon">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="alert-info">
                            <h4>Transporte Atrasado</h4>
                            <p>Transporte de resíduos está atrasado</p>
                        </div>
                        <span class="alert-time">Há 2h</span>
                    </div>
                    <div class="alert-body">
                        <p>O transporte de resíduos perigosos do Setor A está com atraso de 3 horas na rota programada.</p>
                    </div>
                    <div class="alert-actions">
                        <button class="btn-acknowledge">
                            <i class="fas fa-check"></i> Reconhecer
                        </button>
                    </div>
                </div>
                
                <div class="alert-card urgent">
                    <div class="alert-header">
                        <div class="alert-icon">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="alert-info">
                            <h4>Falha no Equipamento</h4>
                            <p>Equipamento de reciclagem está inoperante</p>
                        </div>
                        <span class="alert-time">Há 5h</span>
                    </div>
                    <div class="alert-body">
                        <p>Prensa hidráulica da linha de reciclagem de plásticos apresentou falha no sistema hidráulico.</p>
                    </div>
                    <div class="alert-actions">
                        <button class="btn-acknowledge">
                            <i class="fas fa-check"></i> Reconhecer
                        </button>
                    </div>
                </div>
                
                <div class="alert-card info">
                    <div class="alert-header">
                        <div class="alert-icon">
                            <i class="fas fa-info-circle"></i>
                        </div>
                        <div class="alert-info">
                            <h4>Atraso na Coleta</h4>
                            <p>Atraso na coleta dos resíduos</p>
                        </div>
                        <span class="alert-time">Hoje 08:30</span>
                    </div>
                    <div class="alert-body">
                        <p>Coleta de resíduos orgânicos do Setor de Alimentação será realizada às 10:00 (atraso de 1h).</p>
                    </div>
                    <div class="alert-actions">
                        <button class="btn-acknowledge">
                            <i class="fas fa-check"></i> Reconhecer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateWasteTracking() {
    return `
        <div class="waste-tracking-page">
            <div class="page-header">
                <h3><i class="fas fa-recycle"></i> Rastreamento de Resíduos</h3>
                <button class="btn-add-waste">
                    <i class="fas fa-plus"></i> Adicionar Resíduo
                </button>
            </div>
            
            <div class="waste-cards-grid">
                <div class="waste-card">
                    <div class="waste-card-header">
                        <div class="waste-type">
                            <div class="type-icon" style="background: #3B82F6;">
                                <i class="fas fa-tint"></i>
                            </div>
                            <div>
                                <h4>Efluentes</h4>
                                <p class="waste-subtitle">Tratamento Industrial</p>
                            </div>
                        </div>
                        <div class="waste-status collected">
                            <i class="fas fa-check-circle"></i>
                            <span>Coletado</span>
                        </div>
                    </div>
                    
                    <div class="waste-details">
                        <div class="detail">
                            <span class="detail-label">Status</span>
                            <span class="detail-value">Em Trânsito</span>
                        </div>
                        <div class="detail">
                            <span class="detail-label">Peso</span>
                            <span class="detail-value">2.5 ton</span>
                        </div>
                        <div class="detail">
                            <span class="detail-label">Coletado</span>
                            <span class="detail-value">15/04 10:30</span>
                        </div>
                    </div>
                    
                    <div class="waste-actions">
                        <button class="btn-track">
                            <i class="fas fa-map-marker-alt"></i> Rastrear
                        </button>
                        <button class="btn-details">
                            <i class="fas fa-eye"></i> Detalhes
                        </button>
                    </div>
                </div>
                
                <div class="waste-card">
                    <div class="waste-card-header">
                        <div class="waste-type">
                            <div class="type-icon" style="background: #10B981;">
                                <i class="fas fa-file-alt"></i>
                            </div>
                            <div>
                                <h4>Resíduos Papel</h4>
                                <p class="waste-subtitle">Setor Administrativo</p>
                            </div>
                        </div>
                        <div class="waste-status pending">
                            <i class="fas fa-clock"></i>
                            <span>Pendente</span>
                        </div>
                    </div>
                    
                    <div class="waste-details">
                        <div class="detail">
                            <span class="detail-label">Status</span>
                            <span class="detail-value">Aguardando</span>
                        </div>
                        <div class="detail">
                            <span class="detail-label">Peso</span>
                            <span class="detail-value">350 kg</span>
                        </div>
                        <div class="detail">
                            <span class="detail-label">Coletado</span>
                            <span class="detail-value">--:--</span>
                        </div>
                    </div>
                    
                    <div class="waste-actions">
                        <button class="btn-track">
                            <i class="fas fa-map-marker-alt"></i> Rastrear
                        </button>
                        <button class="btn-details">
                            <i class="fas fa-eye"></i> Detalhes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function generateCompanyDetail(type) {
    const details = {
        about: {
            title: 'Quem Somos',
            content: `
                <div class="company-detail-page">
                    <h3><i class="fas fa-info-circle"></i> Quem Somos</h3>
                    <div class="company-content">
                        <p>A EcoTrace nasceu da inquietação de engenheiros ambientais e especialistas em tecnologia que percebiam um gargalo recorrente na indústria: a falta de visibilidade sobre o ciclo de vida dos resíduos e o consumo excessivo de energia em processos produtivos.</p>
                        
                        <h4>Nossa Missão</h4>
                        <p>Conectar sustentabilidade e inteligência de dados para transformar a indústria com soluções digitais que geram impacto real e mensurável.</p>
                        
                        <div class="mission-stats">
                            <div class="mission-stat">
                                <div class="stat-number">2018</div>
                                <div class="stat-label">Fundação</div>
                            </div>
                            <div class="mission-stat">
                                <div class="stat-number">50+</div>
                                <div class="stat-label">Clientes</div>
                            </div>
                            <div class="mission-stat">
                                <div class="stat-number">15</div>
                                <div class="stat-label">Especialistas</div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        services: {
            title: 'O que Oferecemos',
            content: `
                <div class="company-detail-page">
                    <h3><i class="fas fa-box-open"></i> O que Oferecemos</h3>
                    <div class="company-content">
                        <div class="services-list">
                            <div class="service-item">
                                <div class="service-icon">
                                    <i class="fas fa-recycle"></i>
                                </div>
                                <div class="service-info">
                                    <h4>Rastreamento de Resíduos</h4>
                                    <p>Monitoramento em tempo real da geração, transporte e destino final de resíduos industriais.</p>
                                </div>
                            </div>
                            
                            <div class="service-item">
                                <div class="service-icon">
                                    <i class="fas fa-bolt"></i>
                                </div>
                                <div class="service-info">
                                    <h4>Monitoramento Energético</h4>
                                    <p>Análise inteligente do consumo energético com identificação de oportunidades de economia.</p>
                                </div>
                            </div>
                            
                            <div class="service-item">
                                <div class="service-icon">
                                    <i class="fas fa-chart-line"></i>
                                </div>
                                <div class="service-info">
                                    <h4>Relatórios ESG Automatizados</h4>
                                    <p>Geração automática de relatórios para órgãos reguladores e stakeholders.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        contact: {
            title: 'Contatos',
            content: `
                <div class="company-detail-page">
                    <h3><i class="fas fa-address-book"></i> Contatos</h3>
                    <div class="company-content">
                        <div class="contact-list">
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <div>
                                    <h4>Email</h4>
                                    <p>contato@ecotrace.com</p>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <div>
                                    <h4>Telefone</h4>
                                    <p>(11) 3456-7890</p>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <div>
                                    <h4>Endereço</h4>
                                    <p>Av. Paulista, 1000 - São Paulo, SP</p>
                                </div>
                            </div>
                            
                            <div class="contact-item">
                                <i class="fas fa-clock"></i>
                                <div>
                                    <h4>Horário de Atendimento</h4>
                                    <p>Segunda a Sexta: 8h às 18h</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        sustainability: {
            title: 'Sustentabilidade',
            content: `
                <div class="company-detail-page">
                    <h3><i class="fas fa-seedling"></i> Sustentabilidade</h3>
                    <div class="company-content">
                        <p>A EcoTrace está comprometida com os Objetivos de Desenvolvimento Sustentável (ODS) da ONU e práticas ESG (Environmental, Social, Governance).</p>
                        
                        <div class="sustainability-goals">
                            <div class="goal-card">
                                <div class="goal-icon">
                                    <i class="fas fa-leaf"></i>
                                </div>
                                <h4>ODS 9</h4>
                                <p>Indústria, Inovação e Infraestrutura</p>
                            </div>
                            
                            <div class="goal-card">
                                <div class="goal-icon">
                                    <i class="fas fa-industry"></i>
                                </div>
                                <h4>ODS 12</h4>
                                <p>Consumo e Produção Responsáveis</p>
                            </div>
                            
                            <div class="goal-card">
                                <div class="goal-icon">
                                    <i class="fas fa-bolt"></i>
                                </div>
                                <h4>ODS 13</h4>
                                <p>Ação Contra a Mudança Global do Clima</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }
    };
    
    return details[type]?.content || generateDefaultContent(type);
}

function generateDefaultContent(page) {
    return `
        <div class="default-content">
            <div class="empty-state">
                <i class="fas fa-cogs"></i>
                <h3>${getPageName(page)}</h3>
                <p>Esta funcionalidade está em desenvolvimento.</p>
                <button class="btn btn-primary" onclick="loadContent('overview')">
                    <i class="fas fa-home"></i> Voltar para Visão Geral
                </button>
            </div>
        </div>
    `;
}

function getPageName(page) {
    const names = {
        'overview': 'Visão Geral',
        'analytics': 'Análises',
        'alerts': 'Alertas',
        'reports': 'Relatórios',
        'waste': 'Rastreamento de Resíduos',
        'energy': 'Monitoramento Energético',
        'water': 'Consumo de Água',
        'about': 'Quem Somos',
        'services': 'O que Oferecemos',
        'contact': 'Contatos',
        'sustainability': 'Sustentabilidade',
        'settings': 'Configurações',
        'users': 'Usuários'
    };
    
    return names[page] || 'Página';
}

function setupContentEvents() {
    // Botões de reconhecimento de alertas
    const acknowledgeBtns = document.querySelectorAll('.btn-acknowledge');
    acknowledgeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const alertCard = this.closest('.alert-card');
            if (alertCard) {
                alertCard.style.opacity = '0.6';
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-check"></i> Reconhecido';
                showMessage('Alerta reconhecido', 'success');
            }
        });
    });
    
    // Botões de detalhes
    const detailBtns = document.querySelectorAll('.btn-details');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showMessage('Carregando detalhes...', 'info');
        });
    });
    
    // Botão de marcar todos como lidos
    const markAllReadBtn = document.querySelector('.btn-mark-all-read');
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', function() {
            const alertCards = document.querySelectorAll('.alert-card');
            alertCards.forEach(card => {
                card.style.opacity = '0.6';
                const btn = card.querySelector('.btn-acknowledge');
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<i class="fas fa-check"></i> Reconhecido';
                }
            });
            showMessage('Todos os alertas foram marcados como lidos', 'success');
        });
    }
    
    // Botão de adicionar resíduo
    const addWasteBtn = document.querySelector('.btn-add-waste');
    if (addWasteBtn) {
        addWasteBtn.addEventListener('click', function() {
            showMessage('Abrindo formulário para adicionar resíduo...', 'info');
        });
    }
}

function showCompanyInfo(type) {
    const infoContent = {
        about: {
            title: 'Quem Somos - Detalhes',
            content: `
                <div class="company-detail-modal">
                    <h4>História Completa</h4>
                    <p>A EcoTrace nasceu em 2018 de um grupo de engenheiros ambientais que identificaram uma lacuna crítica na indústria: a falta de visibilidade sobre o ciclo de vida completo dos resíduos industriais.</p>
                    
                    <h4>Nossa Evolução</h4>
                    <ul>
                        <li><strong>2018:</strong> Fundação como consultoria ambiental</li>
                        <li><strong>2019:</strong> Desenvolvimento da primeira versão da plataforma</li>
                        <li><strong>2020:</strong> Primeiros clientes industriais</li>
                        <li><strong>2022:</strong> Expansão para monitoramento energético</li>
                        <li><strong>2023:</strong> Implementação de relatórios ESG automáticos</li>
                        <li><strong>2024:</strong> Mais de 50 clientes atendidos</li>
                    </ul>
                </div>
            `
        },
        services: {
            title: 'Nossos Serviços',
            content: `
                <div class="company-detail-modal">
                    <h4>Detalhes dos Serviços</h4>
                    
                    <div class="service-detail">
                        <h5>Rastreamento de Resíduos</h5>
                        <ul>
                            <li>Identificação e classificação de resíduos</li>
                            <li>Monitoramento em tempo real do transporte</li>
                            <li>Certificação de destino final adequado</li>
                            <li>Relatórios de conformidade ambiental</li>
                        </ul>
                    </div>
                    
                    <div class="service-detail">
                        <h5>Monitoramento Energético</h5>
                        <ul>
                            <li>Análise de consumo por setor/máquina</li>
                            <li>Identificação de desperdícios</li>
                            <li>Recomendações de otimização</li>
                            <li>Projeção de economia</li>
                        </ul>
                    </div>
                </div>
            `
        }
    };
    
    const info = infoContent[type];
    if (info) {
        showModal(info.title, info.content);
    } else {
        showModal('Informações', `
            <div class="company-detail-modal">
                <p>Informações detalhadas sobre ${getPageName(type)}.</p>
                <p>Para mais informações, entre em contato conosco.</p>
            </div>
        `);
    }
}

function showUserProfile() {
    showModal('Perfil do Usuário', `
        <div class="profile-modal">
            <div class="profile-header">
                <div class="profile-avatar-large">
                    <span>AM</span>
                </div>
                <div class="profile-info">
                    <h4>Alice Mendonça</h4>
                    <p>Gerente de Sustentabilidade</p>
                    <p class="profile-email">alice.mendonca@empresa.com</p>
                </div>
            </div>
            
            <div class="profile-stats">
                <div class="profile-stat">
                    <div class="stat-value">4</div>
                    <div class="stat-label">Resíduos Ativos</div>
                </div>
                <div class="profile-stat">
                    <div class="stat-value">85%</div>
                    <div class="stat-label">Eficiência</div>
                </div>
                <div class="profile-stat">
                    <div class="stat-value">12</div>
                    <div class="stat-label">Relatórios</div>
                </div>
            </div>
            
            <div class="profile-actions">
                <button class="btn btn-primary" style="width: 100%;" onclick="showMessage('Editando perfil...', 'info'); closeModal();">
                    <i class="fas fa-edit"></i> Editar Perfil
                </button>
            </div>
        </div>
    `);
}

function setupInteractions() {
    // Configurar modal
    setupModal();
}

function setupModal() {
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

function showModal(title, content) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modalOverlay || !modalTitle || !modalBody) return;
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modalOverlay.classList.add('active');
    
    // Configurar botão de fechar
    const closeBtn = modalOverlay.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.onclick = closeModal;
    }
    
    const modalCloseBtn = document.getElementById('modalClose');
    if (modalCloseBtn) {
        modalCloseBtn.onclick = closeModal;
    }
}

function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
}

function setupMessageSystem() {
    // Adicionar estilos para mensagens
    const style = document.createElement('style');
    style.textContent = `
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
            color: white;
            font-weight: 500;
        }
        
        .message-success {
            background: #10B981;
        }
        
        .message-error {
            background: #EF4444;
        }
        
        .message-info {
            background: #3B82F6;
        }
        
        .message-warning {
            background: #F59E0B;
        }
        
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
    `;
    document.head.appendChild(style);
}

function showMessage(text, type = 'info') {
    // Remover mensagens existentes
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Criar nova mensagem
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    
    // Ícone baseado no tipo
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    
    messageDiv.innerHTML = `
        <i class="fas fa-${icons[type] || 'info-circle'}"></i>
        <span>${text}</span>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover após 3 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 300);
    }, 3000);
}

// ===== FUNÇÃO DE RASTREAMENTO CORRIGIDA =====
function setupRastreamentoButton() {
    // Botão principal "RASTREAR AGORA" no dashboard
    const rastrearBtn = document.getElementById('rastrearBtn');
    if (rastrearBtn) {
        rastrearBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Redirecionando para rastreamento em tempo real...');
            showMessage('Abrindo rastreamento em tempo real...', 'info');
            window.location.href = 'rastreamento_tempo_real.html';
        });
    }
    
    // Botões de rastreamento dentro dos cards de resíduos (carregados dinamicamente)
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-track')) {
            e.preventDefault();
            console.log('Botão de rastreamento clicado...');
            showMessage('Abrindo mapa de rastreamento...', 'info');
            window.location.href = 'rastreamento_tempo_real.html';
        }
    });
    
    // Botões de rastreamento nos cards da seção de rastreamento rápido
    document.querySelectorAll('.rastreamento-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-track') && !e.target.closest('.btn-details')) {
                console.log('Card de rastreamento clicado...');
                showMessage('Abrindo detalhes do rastreamento...', 'info');
                window.location.href = 'rastreamento_tempo_real.html';
            }
        });
    });
}

// ===== FUNÇÕES GLOBAIS =====

// Inicialização final
console.log('Dashboard EcoTrace pronto para uso! Sistema de rastreamento configurado.');
document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
        document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});