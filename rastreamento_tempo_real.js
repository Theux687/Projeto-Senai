// Sistema de Rastreamento em Tempo Real - EcoTrace

document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de rastreamento em tempo real inicializando...');
    
    // Inicializar componentes
    initializeTime();
    initializeMap();
    initializeEvents();
    initializeAutoRefresh();
});

// ===== FUNÇÕES DE INICIALIZAÇÃO =====

function initializeTime() {
    // Atualizar relógio em tempo real
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const dateStr = now.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long'
        });
        
        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = `${timeStr} • ${dateStr}`;
        }
    }
    
    // Atualizar imediatamente e a cada segundo
    updateClock();
    setInterval(updateClock, 1000);
}

function initializeMap() {
    console.log('Inicializando mapa...');
    
    // Coordenadas iniciais (São Paulo)
    const initialCoords = [-23.5505, -46.6333];
    
    // Criar mapa
    const map = L.map('mapaRastreamento').setView(initialCoords, 12);
    
    // Adicionar tile layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Adicionar marcadores de exemplo
    addDemoMarkers(map);
    
    // Salvar referência do mapa para uso posterior
    window.ecotraceMap = map;
    
    return map;
}

function addDemoMarkers(map) {
    // Pontos de interesse para o rastreamento
    const points = [
        {
            coords: [-23.5505, -46.6333],
            title: 'Fábrica Principal',
            type: 'factory',
            residuo: 'Efluentes',
            color: '#3B82F6'
        },
        {
            coords: [-23.5405, -46.6433],
            title: 'Estação de Tratamento B',
            type: 'treatment',
            residuo: 'Destino Final',
            color: '#10B981'
        },
        {
            coords: [-23.5605, -46.6233],
            title: 'Setor Administrativo',
            type: 'office',
            residuo: 'Papel Reciclável',
            color: '#F59E0B'
        },
        {
            coords: [-23.5705, -46.6133],
            title: 'Incineração Central',
            type: 'incinerator',
            residuo: 'Hospitalares',
            color: '#EF4444'
        }
    ];
    
    // Ícones customizados
    const iconFactory = L.divIcon({
        className: 'custom-marker',
        html: '<i class="fas fa-industry"></i>',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    const iconTreatment = L.divIcon({
        className: 'custom-marker',
        html: '<i class="fas fa-recycle"></i>',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    const iconOffice = L.divIcon({
        className: 'custom-marker',
        html: '<i class="fas fa-building"></i>',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    const iconIncinerator = L.divIcon({
        className: 'custom-marker',
        html: '<i class="fas fa-fire"></i>',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    // Adicionar marcadores
    points.forEach(point => {
        let icon;
        switch(point.type) {
            case 'factory': icon = iconFactory; break;
            case 'treatment': icon = iconTreatment; break;
            case 'office': icon = iconOffice; break;
            case 'incinerator': icon = iconIncinerator; break;
            default: icon = iconFactory;
        }
        
        const marker = L.marker(point.coords, { icon: icon })
            .addTo(map)
            .bindPopup(`
                <div class="map-popup">
                    <h4>${point.title}</h4>
                    <p><strong>Resíduo:</strong> ${point.residuo}</p>
                    <p><strong>Status:</strong> ${point.type === 'factory' ? 'Coleta' : 'Destino'}</p>
                    <button onclick="focusOnPoint(${point.coords[0]}, ${point.coords[1]})" 
                            class="popup-btn">
                        <i class="fas fa-crosshairs"></i> Centralizar
                    </button>
                </div>
            `);
        
        // Adicionar estilo ao marcador
        marker.getElement().style.color = point.color;
        marker.getElement().style.fontSize = '24px';
        marker.getElement().style.textAlign = 'center';
        marker.getElement().style.paddingTop = '8px';
    });
    
    // Adicionar linha de rota (simulação)
    const routePoints = [
        [-23.5505, -46.6333], // Fábrica
        [-23.5455, -46.6383], // Ponto 1
        [-23.5405, -46.6433]  // Estação
    ];
    
    const routeLine = L.polyline(routePoints, {
        color: '#3B82F6',
        weight: 4,
        opacity: 0.7,
        dashArray: '10, 10'
    }).addTo(map);
    
    // Adicionar veículo em movimento (simulação)
    addMovingVehicle(map);
}

function addMovingVehicle(map) {
    // Simular veículo em movimento
    const route = [
        [-23.5505, -46.6333],
        [-23.5485, -46.6353],
        [-23.5465, -46.6373],
        [-23.5445, -46.6393],
        [-23.5425, -46.6413],
        [-23.5405, -46.6433]
    ];
    
    // Criar ícone do veículo
    const vehicleIcon = L.divIcon({
        className: 'vehicle-marker',
        html: '<i class="fas fa-truck-moving"></i>',
        iconSize: [50, 50],
        iconAnchor: [25, 50],
        popupAnchor: [0, -50]
    });
    
    const vehicle = L.marker(route[0], { 
        icon: vehicleIcon,
        zIndexOffset: 1000
    }).addTo(map);
    
    vehicle.getElement().style.color = '#3B82F6';
    vehicle.getElement().style.fontSize = '32px';
    vehicle.getElement().style.textAlign = 'center';
    vehicle.getElement().style.paddingTop = '10px';
    vehicle.getElement().style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))';
    
    // Animação do veículo
    let currentPoint = 0;
    
    function moveVehicle() {
        if (currentPoint < route.length - 1) {
            currentPoint++;
            const nextPoint = route[currentPoint];
            
            // Animação suave
            vehicle.setLatLng(nextPoint);
            
            // Rotacionar o ícone na direção do movimento
            if (currentPoint > 0) {
                const prevPoint = route[currentPoint - 1];
                const angle = calculateAngle(prevPoint, nextPoint);
                vehicle.getElement().style.transform = `rotate(${angle}deg)`;
            }
            
            // Atualizar popup
            vehicle.bindPopup(`
                <div class="vehicle-popup">
                    <h4>VUC-01 (Carlos Silva)</h4>
                    <p><i class="fas fa-box"></i> Efluentes Industriais</p>
                    <p><i class="fas fa-weight-hanging"></i> 2.5 toneladas</p>
                    <p><i class="fas fa-road"></i> Ponto ${currentPoint + 1}/${route.length}</p>
                    <p><i class="fas fa-clock"></i> ETA: ${(route.length - currentPoint) * 5} min</p>
                </div>
            `).openPopup();
            
            setTimeout(moveVehicle, 3000); // Mover a cada 3 segundos
        } else {
            // Chegou ao destino
            vehicle.bindPopup(`
                <div class="vehicle-popup success">
                    <h4><i class="fas fa-check-circle"></i> Chegou ao Destino!</h4>
                    <p>Veículo chegou à Estação de Tratamento B</p>
                    <p><i class="fas fa-clock"></i> ${new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</p>
                </div>
            `).openPopup();
            
            vehicle.getElement().style.color = '#10B981';
        }
    }
    
    // Iniciar movimento após 2 segundos
    setTimeout(moveVehicle, 2000);
    
    return vehicle;
}

function calculateAngle(point1, point2) {
    // Calcular ângulo entre dois pontos
    const lat1 = point1[0] * Math.PI / 180;
    const lon1 = point1[1] * Math.PI / 180;
    const lat2 = point2[0] * Math.PI / 180;
    const lon2 = point2[1] * Math.PI / 180;
    
    const y = Math.sin(lon2 - lon1) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) -
              Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);
    
    const angle = Math.atan2(y, x) * 180 / Math.PI;
    return (angle + 360) % 360;
}

function initializeEvents() {
    console.log('Configurando eventos...');
    
    // Botões de controle do mapa
    document.getElementById('zoomIn')?.addEventListener('click', function() {
        if (window.ecotraceMap) {
            window.ecotraceMap.zoomIn();
            showNotification('Mapa ampliado', 'info');
        }
    });
    
    document.getElementById('zoomOut')?.addEventListener('click', function() {
        if (window.ecotraceMap) {
            window.ecotraceMap.zoomOut();
            showNotification('Mapa reduzido', 'info');
        }
    });
    
    document.getElementById('centerMap')?.addEventListener('click', function() {
        if (window.ecotraceMap) {
            window.ecotraceMap.setView([-23.5505, -46.6333], 12);
            showNotification('Mapa centralizado', 'info');
        }
    });
    
    // Botão de exportar logs
    document.getElementById('exportLogs')?.addEventListener('click', function() {
        exportLogs();
    });
    
    // Botão de atualizar dados
    document.getElementById('refreshData')?.addEventListener('click', function() {
        refreshData();
    });
    
    // Botão de ajuda
    document.getElementById('showHelp')?.addEventListener('click', function() {
        showHelpModal();
    });
    
    // Botões dos resíduos
    document.querySelectorAll('.rt-residuo-card').forEach(card => {
        card.addEventListener('click', function() {
            const residuoId = this.getAttribute('data-id');
            showResiduoDetails(residuoId);
        });
    });
    
    // Botões de ação nos resíduos
    document.querySelectorAll('.rt-action-btn, .rt-alert-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Evitar que clique no botão ative o card
        });
    });
    
    // Botões de alerta
    document.querySelectorAll('.rt-alerta-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const alerta = this.closest('.rt-alerta-item');
            alerta.style.opacity = '0.5';
            this.disabled = true;
            this.textContent = 'Verificado ✓';
            showNotification('Alerta verificado e registrado', 'success');
        });
    });
}

function initializeAutoRefresh() {
    // Atualizar progresso dos resíduos a cada 30 segundos
    setInterval(updateResiduoProgress, 30000);
    
    // Atualizar logs a cada 45 segundos
    setInterval(addNewLog, 45000);
    
    // Simular atualizações de status
    setInterval(simulateStatusUpdates, 60000);
}

// ===== FUNÇÕES DE ATUALIZAÇÃO =====

function updateResiduoProgress() {
    const progressBars = document.querySelectorAll('.rt-progress-fill');
    
    progressBars.forEach(bar => {
        const currentWidth = parseFloat(bar.style.width) || 65;
        let newWidth = currentWidth + Math.random() * 5;
        
        if (newWidth > 100) newWidth = 100;
        
        bar.style.width = `${newWidth}%`;
        
        // Atualizar texto ETA
        const progressText = bar.closest('.rt-residuo-progress')?.querySelector('.rt-progress-text span:last-child');
        if (progressText) {
            const etaMinutes = Math.round((100 - newWidth) * 0.7);
            progressText.textContent = `ETA: ${etaMinutes} min`;
        }
    });
}

function addNewLog() {
    const logsContainer = document.querySelector('.rt-logs-container');
    if (!logsContainer) return;
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    const logTypes = [
        {
            icon: 'fa-sync-alt',
            title: 'Atualização de Posição',
            message: 'VUC-01 atualizou localização via GPS',
            type: 'normal'
        },
        {
            icon: 'fa-temperature-low',
            title: 'Temperatura Estável',
            message: 'Container mantém 28°C dentro dos limites',
            type: 'normal'
        },
        {
            icon: 'fa-road',
            title: 'Trânsito Livre',
            message: 'Nenhum congestionamento na rota principal',
            type: 'normal'
        }
    ];
    
    const randomLog = logTypes[Math.floor(Math.random() * logTypes.length)];
    
    const logItem = document.createElement('div');
    logItem.className = 'rt-log-item';
    
    logItem.innerHTML = `
        <div class="rt-log-time">${timeStr}</div>
        <div class="rt-log-content">
            <i class="fas ${randomLog.icon}"></i>
            <div>
                <h4>${randomLog.title}</h4>
                <p>${randomLog.message}</p>
            </div>
        </div>
    `;
    
    // Adicionar no início
    logsContainer.insertBefore(logItem, logsContainer.firstChild);
    
    // Limitar a 10 logs
    if (logsContainer.children.length > 10) {
        logsContainer.removeChild(logsContainer.lastChild);
    }
    
    // Animação
    logItem.style.opacity = '0';
    logItem.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        logItem.style.transition = 'all 0.3s ease';
        logItem.style.opacity = '1';
        logItem.style.transform = 'translateY(0)';
    }, 10);
}

function simulateStatusUpdates() {
    // Simular mudanças aleatórias de status
    const statusElements = document.querySelectorAll('.rt-residuo-status');
    
    statusElements.forEach(statusEl => {
        // Apenas para itens não atrasados
        if (!statusEl.classList.contains('delayed')) {
            const rand = Math.random();
            
            if (rand > 0.8) { // 20% de chance de mudança
                if (statusEl.classList.contains('in-transit')) {
                    statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Entregue';
                    statusEl.className = 'rt-residuo-status delivered';
                    statusEl.style.background = 'rgba(16, 185, 129, 0.1)';
                    statusEl.style.color = '#10B981';
                    statusEl.style.borderColor = '#10B981';
                }
            }
        }
    });
}

// ===== FUNÇÕES DE AÇÃO =====

function showResiduoDetails(residuoId) {
    console.log('Mostrando detalhes do resíduo:', residuoId);
    
    // Encontrar card clicado
    const card = document.querySelector(`.rt-residuo-card[data-id="${residuoId}"]`);
    if (!card) return;
    
    // Destacar card
    document.querySelectorAll('.rt-residuo-card').forEach(c => {
        c.classList.remove('active');
    });
    card.classList.add('active');
    
    // Mostrar notificação
    const residuoName = card.querySelector('h3').textContent;
    showNotification(`Foco em: ${residuoName}`, 'info');
    
    // Centralizar no mapa se houver coordenadas específicas
    if (window.ecotraceMap) {
        // Coordenadas baseadas no ID do resíduo
        const coordsMap = {
            '1': [-23.5455, -46.6383],
            '2': [-23.5605, -46.6233],
            '3': [-23.5705, -46.6133]
        };
        
        if (coordsMap[residuoId]) {
            window.ecotraceMap.setView(coordsMap[residuoId], 14);
        }
    }
}

function refreshData() {
    const refreshBtn = document.getElementById('refreshData');
    const originalHTML = refreshBtn.innerHTML;
    
    // Mostrar loading
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
    refreshBtn.disabled = true;
    
    // Simular atualização
    setTimeout(() => {
        // Atualizar alguns dados
        updateResiduoProgress();
        addNewLog();
        
        // Restaurar botão
        refreshBtn.innerHTML = originalHTML;
        refreshBtn.disabled = false;
        
        showNotification('Dados atualizados com sucesso!', 'success');
    }, 1500);
}

function exportLogs() {
    showNotification('Gerando relatório de logs...', 'info');
    
    setTimeout(() => {
        // Criar dados para exportação
        const logs = [];
        document.querySelectorAll('.rt-log-item').forEach(item => {
            const time = item.querySelector('.rt-log-time').textContent;
            const title = item.querySelector('h4').textContent;
            const message = item.querySelector('p').textContent;
            
            logs.push({ time, title, message });
        });
        
        // Criar arquivo JSON
        const data = {
            empresa: "EcoTrace",
            data: new Date().toISOString(),
            logs: logs,
            resumo: {
                residuosAtivos: 3,
                veiculosOperando: 2,
                alertasAtivos: 1,
                eficiencia: "98%"
            }
        };
        
        // Criar blob e link para download
        const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ecotrace-logs-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('Logs exportados com sucesso!', 'success');
    }, 1000);
}

function showHelpModal() {
    const modalHTML = `
        <div class="modal-overlay" id="helpModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-question-circle"></i> Ajuda - Rastreamento</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="help-section">
                        <h4>Como usar o rastreamento:</h4>
                        <ul>
                            <li><strong>Clique nos cards</strong> para focar no resíduo no mapa</li>
                            <li><strong>Use os controles do mapa</strong> para zoom e centralização</li>
                            <li><strong>Atualização automática</strong> a cada 30 segundos</li>
                            <li><strong>Alertas em vermelho</strong> requerem atenção imediata</li>
                        </ul>
                        
                        <h4>Símbolos no mapa:</h4>
                        <div class="symbols-grid">
                            <div class="symbol-item">
                                <i class="fas fa-industry"></i>
                                <span>Fábrica/Origem</span>
                            </div>
                            <div class="symbol-item">
                                <i class="fas fa-recycle"></i>
                                <span>Estação de Tratamento</span>
                            </div>
                            <div class="symbol-item">
                                <i class="fas fa-truck-moving"></i>
                                <span>Veículo em Movimento</span>
                            </div>
                            <div class="symbol-item">
                                <i class="fas fa-fire"></i>
                                <span>Incineração</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary close-modal">Fechar</button>
                    <button class="btn btn-primary" onclick="window.location.href='mailto:suporte@ecotrace.com'">
                        <i class="fas fa-headset"></i> Contatar Suporte
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar modal ao body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Configurar fechamento
    const modal = document.getElementById('helpModal');
    const closeBtns = modal.querySelectorAll('.close-modal');
    
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.remove();
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Adicionar estilos se necessário
    addModalStyles();
}

function addModalStyles() {
    if (!document.getElementById('modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                background: white;
                border-radius: 16px;
                width: 90%;
                max-width: 500px;
                max-height: 80vh;
                overflow: auto;
                animation: slideUp 0.3s ease;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                border-bottom: 2px solid #E2E8F0;
            }
            
            .modal-header h3 {
                margin: 0;
                font-size: 20px;
                color: #2D3748;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .close-modal {
                background: none;
                border: none;
                font-size: 24px;
                color: #718096;
                cursor: pointer;
                padding: 0;
                line-height: 1;
            }
            
            .modal-body {
                padding: 20px;
            }
            
            .help-section h4 {
                margin-bottom: 10px;
                color: #2D3748;
            }
            
            .help-section ul {
                padding-left: 20px;
                margin-bottom: 20px;
            }
            
            .help-section li {
                margin-bottom: 8px;
                color: #4A5568;
            }
            
            .symbols-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 15px;
                margin-top: 20px;
            }
            
            .symbol-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px;
                background: #F7FAFC;
                border-radius: 10px;
            }
            
            .symbol-item i {
                font-size: 20px;
                color: #00A859;
                width: 30px;
            }
            
            .modal-footer {
                padding: 20px;
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                border-top: 1px solid #E2E8F0;
            }
            
            .btn {
                padding: 12px 20px;
                border-radius: 10px;
                border: none;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                font-size: 14px;
            }
            
            .btn-primary {
                background: linear-gradient(135deg, #00A859, #2D5AA0);
                color: white;
            }
            
            .btn-secondary {
                background: #E2E8F0;
                color: #4A5568;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from {
                    transform: translateY(30px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function showNotification(message, type = 'info') {
    // Remover notificações anteriores
    const existing = document.querySelectorAll('.rt-notification');
    existing.forEach(el => el.remove());
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `rt-notification rt-notification-${type}`;
    
    // Ícone baseado no tipo
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    if (type === 'error') icon = 'times-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    // Adicionar estilos
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .rt-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 9998;
                animation: slideInRight 0.3s ease;
                color: white;
                font-weight: 500;
                max-width: 400px;
            }
            
            .rt-notification-success {
                background: #10B981;
            }
            
            .rt-notification-info {
                background: #3B82F6;
            }
            
            .rt-notification-warning {
                background: #F59E0B;
            }
            
            .rt-notification-error {
                background: #EF4444;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
    
    // Adicionar animação de saída
    if (!document.getElementById('notification-out-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-out-styles';
        style.textContent = `
            @keyframes slideOutRight {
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
}

// ===== FUNÇÕES GLOBAIS =====

// Função para centralizar em um ponto no mapa (usada nos popups)
window.focusOnPoint = function(lat, lng) {
    if (window.ecotraceMap) {
        window.ecotraceMap.setView([lat, lng], 15);
        showNotification('Mapa centralizado na localização', 'info');
    }
};

// Inicialização final
console.log('Sistema de rastreamento pronto! Todos os sistemas operacionais.');