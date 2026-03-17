/**
 * CyberShield Dashboard - Application Logic
 * Professional, modular JavaScript for cybersecurity visualization
 */

(function() {
    'use strict';

    // ========================================
    // Configuration & Data
    // ========================================
    const CONFIG = {
        animationDuration: 400,
        toastDuration: 5000,
        chartData: {
            days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        }
    };

    const DRILLDOWN_DATA = {
        'security-score': {
            title: 'Security Score',
            subtitle: 'Your overall security posture: Good (85/100)',
            stats: [
                { value: '85', label: 'Total Score', color: 'var(--status-success)' },
                { value: '92', label: 'Network Security', color: 'var(--status-success)' },
                { value: '78', label: 'Endpoint Protection', color: 'var(--status-warning)' },
                { value: '88', label: 'Identity Management', color: 'var(--accent-cyan)' }
            ],
            events: [
                { time: '14:32', type: 'info', text: 'Firewall rules updated successfully' },
                { time: '12:15', type: 'warning', text: 'Unusual login pattern detected' },
                { time: '10:45', type: 'success', text: 'New endpoint enrolled in protection' },
                { time: '09:22', type: 'info', text: 'Security policy refreshed' },
                { time: '08:00', type: 'success', text: 'Daily threat scan completed' }
            ]
        },
        'active-threats': {
            title: 'Active Threats',
            subtitle: '12 threats require your attention',
            stats: [
                { value: '12', label: 'Total Active', color: 'var(--status-warning)' },
                { value: '3', label: 'Critical', color: 'var(--status-danger)' },
                { value: '5', label: 'Medium', color: 'var(--accent-amber)' },
                { value: '4', label: 'Low', color: 'var(--status-success)' }
            ],
            events: [
                { time: '14:45', type: 'critical', text: 'Ransomware variant detected on workstation-042' },
                { time: '13:20', type: 'warning', text: 'Suspicious PowerShell execution blocked' },
                { time: '11:55', type: 'critical', text: 'C2 beacon detected from internal IP' },
                { time: '10:30', type: 'warning', text: 'Brute force attempt on admin portal' },
                { time: '09:15', type: 'critical', text: 'Data exfiltration attempt blocked' }
            ]
        },
        'blocked-attacks': {
            title: 'Blocked Attacks',
            subtitle: '1,247 threats successfully mitigated today',
            stats: [
                { value: '1,247', label: 'Total Blocked', color: 'var(--status-success)' },
                { value: '892', label: 'Network Layer', color: 'var(--accent-cyan)' },
                { value: '234', label: 'Endpoint', color: 'var(--accent-emerald)' },
                { value: '121', label: 'Application', color: 'var(--accent-purple)' }
            ],
            events: [
                { time: '14:50', type: 'success', text: 'DDoS attack mitigated at edge' },
                { time: '13:35', type: 'success', text: 'Malicious payload blocked' },
                { time: '12:10', type: 'info', text: 'Suspicious connection dropped' },
                { time: '10:25', type: 'success', text: 'SQL injection attempt blocked' },
                { time: '08:40', type: 'info', text: 'Threat intelligence updated' }
            ]
        },
        'vulnerabilities': {
            title: 'Vulnerabilities',
            subtitle: '7 open vulnerabilities, 2 patched this week',
            stats: [
                { value: '7', label: 'Open', color: 'var(--status-danger)' },
                { value: '3', label: 'Critical', color: 'var(--status-danger)' },
                { value: '2', label: 'High', color: 'var(--accent-amber)' },
                { value: '2', label: 'Medium', color: 'var(--status-warning)' }
            ],
            events: [
                { time: '14:30', type: 'warning', text: 'CVE-2024-1234 detected on server-01' },
                { time: '12:00', type: 'success', text: 'CVE-2024-5678 patched successfully' },
                { time: '10:15', type: 'info', text: 'Vulnerability scan completed' },
                { time: '09:00', type: 'success', text: 'CVE-2024-9012 patched on 5 hosts' },
                { time: '08:00', type: 'info', text: 'Monthly scan report generated' }
            ]
        },
        'malware': {
            title: 'Malware Analysis',
            subtitle: '847 detected malware instances',
            stats: [
                { value: '312', label: 'Trojans', color: 'var(--status-danger)' },
                { value: '245', label: 'Ransomware', color: 'var(--status-danger)' },
                { value: '178', label: 'Viruses', color: 'var(--accent-amber)' },
                { value: '112', label: 'Worms', color: 'var(--status-warning)' }
            ],
            events: [
                { time: '14:50', type: 'critical', text: 'Trojan.GenericKD detected and quarantined' },
                { time: '13:35', type: 'critical', text: 'Ransomware.Cryptor blocked successfully' },
                { time: '12:10', type: 'warning', text: 'Suspicious file quarantined' },
                { time: '10:25', type: 'info', text: 'Signature database updated' },
                { time: '08:40', type: 'warning', text: 'PUA detected and removed' }
            ]
        }
    };

    const THREAT_DATA = [
        { id: 'malware', name: 'Malware', detail: 'Trojans, ransomware, viruses', count: 847, level: 'high', icon: '🦠' },
        { id: 'phishing', name: 'Phishing', detail: 'Email & website fraud', count: 234, level: 'medium', icon: '🎣' },
        { id: 'ddos', name: 'DDoS', detail: 'Distributed denial of service', count: 12, level: 'low', icon: '🌊' },
        { id: 'intrusion', name: 'Intrusion', detail: 'Unauthorized access attempts', count: 89, level: 'medium', icon: '🚪' }
    ];

    const NETWORK_DATA = {
        nodes: [
            { id: 'core', type: 'core', icon: '☁️', x: 50, y: 50, label: 'Core Network' },
            { id: 'server1', type: 'server', icon: '🖥️', x: 25, y: 28, label: 'Web Server' },
            { id: 'server2', type: 'server', icon: '🖥️', x: 75, y: 28, label: 'DB Server' },
            { id: 'endpoint1', type: 'endpoint', icon: '💻', x: 18, y: 72, label: 'Workstation 1' },
            { id: 'endpoint2', type: 'endpoint', icon: '💻', x: 38, y: 78, label: 'Workstation 2' },
            { id: 'endpoint3', type: 'endpoint', icon: '💻', x: 62, y: 75, label: 'Workstation 3' },
            { id: 'endpoint4', type: 'endpoint', icon: '💻', x: 82, y: 72, label: 'Workstation 4' },
            { id: 'threat1', type: 'threat', icon: '⚠️', x: 8, y: 45, label: 'Blocked Attack' },
            { id: 'threat2', type: 'threat', icon: '⚠️', x: 92, y: 50, label: 'Suspicious Activity' }
        ],
        connections: [
            { from: 'core', to: 'server1', danger: false },
            { from: 'core', to: 'server2', danger: false },
            { from: 'core', to: 'endpoint1', danger: false },
            { from: 'core', to: 'endpoint2', danger: false },
            { from: 'core', to: 'endpoint3', danger: false },
            { from: 'core', to: 'endpoint4', danger: false },
            { from: 'server1', to: 'endpoint1', danger: false },
            { from: 'server2', to: 'endpoint3', danger: false },
            { from: 'threat1', to: 'endpoint1', danger: true },
            { from: 'threat2', to: 'server2', danger: true }
        ]
    };

    // ========================================
    // DOM Elements
    // ========================================
    const elements = {
        sidebar: document.querySelector('.sidebar'),
        sidebarToggle: document.getElementById('sidebarToggle'),
        tooltip: document.getElementById('tooltip'),
        modal: document.getElementById('drilldownModal'),
        modalTitle: document.getElementById('modalTitle'),
        modalSubtitle: document.getElementById('modalSubtitle'),
        modalStats: document.getElementById('modalStats'),
        eventsList: document.getElementById('eventsList'),
        closeModal: document.getElementById('closeModal'),
        toastContainer: document.getElementById('toastContainer'),
        attackChart: document.getElementById('attackChart'),
        threatList: document.getElementById('threatList'),
        networkCanvas: document.getElementById('networkCanvas'),
        heatmapGrid: document.getElementById('heatmapGrid'),
        refreshBtn: document.getElementById('refreshBtn')
    };

    // ========================================
    // Utility Functions
    // ========================================
    function $(selector) {
        return document.querySelector(selector);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function showTooltip(e, title, value) {
        const tooltip = elements.tooltip;
        tooltip.querySelector('.tooltip-title').textContent = title;
        tooltip.querySelector('.tooltip-value').textContent = value;
        
        const x = e.pageX + 15;
        const y = e.pageY + 15;
        
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
        tooltip.classList.add('visible');
    }

    function hideTooltip() {
        elements.tooltip.classList.remove('visible');
    }

    function animateValue(element, start, end, duration) {
        const startTime = performance.now();
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * easeOut);
            element.textContent = current.toLocaleString();
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    }

    // ========================================
    // Toast Notifications
    // ========================================
    function showToast(message, type = 'alert') {
        const container = elements.toastContainer;
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        const iconSvg = type === 'alert' 
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
        
        toast.innerHTML = `
            <div class="toast-icon ${type}">${iconSvg}</div>
            <div class="toast-message">${message}</div>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        }, CONFIG.toastDuration);
    }

    // ========================================
    // Modal / Drilldown
    // ========================================
    function showModal(key) {
        const data = DRILLDOWN_DATA[key] || DRILLDOWN_DATA['security-score'];
        
        elements.modalTitle.textContent = data.title;
        elements.modalSubtitle.textContent = data.subtitle;
        
        elements.modalStats.innerHTML = data.stats.map(stat => `
            <div class="modal-stat">
                <div class="modal-stat-value" style="color: ${stat.color}">${stat.value}</div>
                <div class="modal-stat-label">${stat.label}</div>
            </div>
        `).join('');
        
        elements.eventsList.innerHTML = data.events.map(event => `
            <div class="event-item">
                <span class="event-time">${event.time}</span>
                <span class="event-type ${event.type}">${event.type}</span>
                <span class="event-text">${event.text}</span>
            </div>
        `).join('');
        
        elements.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function hideModal() {
        elements.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ========================================
    // Chart Rendering
    // ========================================
    function renderAttackChart() {
        const container = elements.attackChart;
        container.innerHTML = '';
        
        CONFIG.chartData.days.forEach(day => {
            const attacks = Math.floor(Math.random() * 70) + 20;
            const blocked = Math.min(attacks + Math.floor(Math.random() * 30) - 10, 95);
            
            const group = document.createElement('div');
            group.className = 'chart-bar-group';
            group.innerHTML = `
                <div class="chart-bar attacks" style="height: ${attacks}%" data-tooltip="Attacks: ${attacks}"></div>
                <div class="chart-bar blocked" style="height: ${blocked}%" data-tooltip="Blocked: ${blocked}"></div>
                <span class="chart-bar-label">${day}</span>
            `;
            container.appendChild(group);
        });
        
        // Add event listeners
        container.querySelectorAll('.chart-bar').forEach(bar => {
            bar.addEventListener('mouseenter', (e) => {
                showTooltip(e, 'Data', bar.dataset.tooltip);
            });
            bar.addEventListener('mouseleave', hideTooltip);
        });
    }

    function renderThreatList() {
        const container = elements.threatList;
        container.innerHTML = THREAT_DATA.map(threat => `
            <div class="threat-item" data-drill="${threat.id}">
                <div class="threat-icon ${threat.id}">${threat.icon}</div>
                <div class="threat-info">
                    <div class="threat-name">${threat.name}</div>
                    <div class="threat-detail">${threat.detail}</div>
                </div>
                <div class="threat-count ${threat.level}">${threat.count.toLocaleString()}</div>
            </div>
        `).join('');
        
        container.querySelectorAll('.threat-item').forEach(item => {
            item.addEventListener('click', () => {
                showModal(item.dataset.drill);
            });
        });
    }

    // ========================================
    // Network Visualization
    // ========================================
    function renderNetworkMap() {
        const container = elements.networkCanvas;
        if (!container) {
            console.warn('Network canvas not found');
            return;
        }
        
        container.innerHTML = '';
        
        try {
            // Draw connections first
            NETWORK_DATA.connections.forEach(conn => {
                const fromNode = NETWORK_DATA.nodes.find(n => n.id === conn.from);
                const toNode = NETWORK_DATA.nodes.find(n => n.id === conn.to);
                
                if (fromNode && toNode) {
                    const line = document.createElement('div');
                    line.className = `network-line ${conn.danger ? 'danger' : 'safe'}`;
                    
                    const dx = toNode.x - fromNode.x;
                    const dy = toNode.y - fromNode.y;
                    const length = Math.sqrt(dx * dx + dy * dy);
                    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
                    
                    line.style.width = `${length}%`;
                    line.style.left = `${fromNode.x}%`;
                    line.style.top = `${fromNode.y}%`;
                    line.style.transform = `rotate(${angle}deg)`;
                    
                    container.appendChild(line);
                }
            });
            
            // Draw nodes
            NETWORK_DATA.nodes.forEach(node => {
                const el = document.createElement('div');
                el.className = `network-node ${node.type}`;
                el.textContent = node.icon;
                el.style.left = `${node.x}%`;
                el.style.top = `${node.y}%`;
                el.title = node.label;
                
                el.addEventListener('mouseenter', (e) => showTooltip(e, 'Network Node', node.label));
                el.addEventListener('mouseleave', hideTooltip);
                el.addEventListener('click', () => showModal('security-score'));
                
                container.appendChild(el);
            });
        } catch (err) {
            console.error('Error rendering network map:', err);
        }
    }

    // ========================================
    // Heatmap
    // ========================================
    function renderHeatmap() {
        const container = elements.heatmapGrid;
        container.innerHTML = '';
        
        for (let i = 0; i < 49; i++) {
            const cell = document.createElement('div');
            const level = Math.floor(Math.random() * 6);
            cell.className = `heatmap-cell level-${level}`;
            cell.dataset.tooltip = `Threats: ${Math.floor(Math.random() * 50)}`;
            
            cell.addEventListener('mouseenter', (e) => showTooltip(e, 'Time Period', cell.dataset.tooltip));
            cell.addEventListener('mouseleave', hideTooltip);
            
            container.appendChild(cell);
        }
    }

    // ========================================
    // Event Handlers
    // ========================================
    function initEventListeners() {
        // Sidebar toggle
        elements.sidebarToggle?.addEventListener('click', () => {
            elements.sidebar.classList.toggle('open');
        });

        // Drilldown cards
        document.querySelectorAll('[data-drill]').forEach(el => {
            el.addEventListener('click', () => showModal(el.dataset.drill));
        });

        // Modal close
        elements.closeModal?.addEventListener('click', hideModal);
        elements.modal.addEventListener('click', (e) => {
            if (e.target === elements.modal) hideModal();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') hideModal();
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                showToast(`Navigated to ${item.querySelector('.nav-text').textContent}`, 'success');
            });
        });

        // Refresh button
        elements.refreshBtn?.addEventListener('click', () => {
            elements.refreshBtn.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                elements.refreshBtn.style.transform = '';
            }, 500);
            
            renderAttackChart();
            renderHeatmap();
            renderNetworkMap();
            showToast('Data refreshed successfully', 'success');
        });

        // Re-render network on resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(renderNetworkMap, 250);
        });

        // Live demo toasts
        setTimeout(() => {
            showToast('New suspicious activity detected on Server-02', 'alert');
        }, 4000);

        setTimeout(() => {
            showToast('Daily security scan completed - No issues found', 'success');
        }, 10000);
    }

    // ========================================
    // Initialization
    // ========================================
    function init() {
        renderAttackChart();
        renderThreatList();
        renderNetworkMap();
        renderHeatmap();
        initEventListeners();
        
        // Animate system health on load
        const healthEl = document.getElementById('systemHealth');
        if (healthEl) {
            animateValue(healthEl, 0, 98.7, 1500);
        }
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
