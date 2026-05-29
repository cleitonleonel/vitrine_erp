class MelinuxBeneficios extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="beneficios" class="beneficios-section section-padding">
                <div class="container">
                    <div class="beneficios-wrapper">
                        <div class="beneficios-content reveal">
                            <span class="section-tag">Impacto Real</span>
                            <h2>Como impulsionamos seus resultados diários</h2>
                            <p class="section-text">
                                Implementar o MeLinux 7.0 brings mudanças imediatas na produtividade diária. Veja as
                                estatísticas médias obtidas em distribuidoras e transportadoras após a implantação:
                            </p>
                            <div class="stats-container">
                            
                                <div class="stat-item">
                                    <div class="stat-header">
                                        <span class="stat-name">Aumento de Produtividade</span>
                                        <span class="stat-value" data-target="45">+45%</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill" style="width: 0%" data-width="45%"></div>
                                    </div>
                                </div>

                                <div class="stat-item">
                                    <div class="stat-header">
                                        <span class="stat-name">Redução de Erros Fiscais/Operacionais</span>
                                        <span class="stat-value" data-target="80">-80%</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill" style="width: 0%" data-width="80%"></div>
                                    </div>
                                </div>

                                <div class="stat-item">
                                    <div class="stat-header">
                                        <span class="stat-name">Automação de Processos Manuais</span>
                                        <span class="stat-value" data-target="65">+65%</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill" style="width: 0%" data-width="65%"></div>
                                    </div>
                                </div>

                                <div class="stat-item">
                                    <div class="stat-header">
                                        <span class="stat-name">Velocidade na Tomada de Decisão</span>
                                        <span class="stat-value" data-target="90">+90%</span>
                                    </div>
                                    <div class="progress-bar-bg">
                                        <div class="progress-bar-fill" style="width: 0%" data-width="90%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="beneficios-visual reveal delay-2">
                            <div class="visual-card-glow"></div>
                            <div class="visual-badge-overlay glass-panel floating">
                                <i data-lucide="check-circle" class="text-success"></i>
                                <div>
                                    <h5>Processos Centralizados</h5>
                                    <p>Tudo em um único banco de dados</p>
                                </div>
                            </div>
                            <div class="visual-illustration glass-panel">
                                <div class="circle-chart-wrapper">
                                    <div class="radial-progress" style="--percent: 78;">
                                        <div class="inner-circle">
                                            <span class="percent-text">78%</span>
                                            <span class="percent-label">Tempo Economizado</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="illustration-details">
                                    <p class="caption">Análise gerencial inteligente integrada para tomada de decisão
                                        acelerada.</p>
                                    <div class="divider"></div>
                                    <div class="badge-list">
                                        <span class="tag-badge"><i data-lucide="check"></i> Agilidade</span>
                                        <span class="tag-badge"><i data-lucide="check"></i> Precisão</span>
                                        <span class="tag-badge"><i data-lucide="check"></i> Segurança</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-beneficios', MelinuxBeneficios);
