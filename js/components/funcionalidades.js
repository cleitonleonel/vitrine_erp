class MelinuxFuncionalidades extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="funcionalidades" class="funcionalidades-section section-padding alt-bg">
                <div class="container">
                    <div class="section-header text-center reveal">
                        <span class="section-tag">Recursos Disponíveis</span>
                        <h2>Tudo o que sua empresa precisa para crescer</h2>
                        <p class="section-subtitle">
                            Uma suíte completa de ferramentas desenhadas para otimizar a produtividade da sua equipe e
                            centralizar as operações.
                        </p>
                    </div>
                    <div class="funcionalidades-grid">

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="dollar-sign"></i>
                            </div>
                            <h4>Gestão Financeira</h4>
                            <p>DRE simplificado, fluxo de caixa diário, integração bancária e faturamento automatizado em
                                poucos cliques.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="archive"></i>
                            </div>
                            <h4>Controle de Estoque</h4>
                            <p>Rastreamento de lotes, alertas automáticos de níveis mínimos de estoque, relatórios de giro e
                                inventário.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="pie-chart"></i>
                            </div>
                            <h4>Dashboard Inteligente</h4>
                            <p>Gráficos interativos com indicadores cruciais de desempenho (KPIs) para monitoramento ágil do
                                negócio.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="bar-chart-3"></i>
                            </div>
                            <h4>Relatórios em Tempo Real</h4>
                            <p>Gere e exporte relatórios gerenciais e fiscais customizados instantaneamente para decisões
                                seguras.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="shopping-cart"></i>
                            </div>
                            <h4>Controle de Vendas</h4>
                            <p>Frente de caixa intuitiva, registro de pedidos, histórico de compras dos clientes e cálculo
                                automático de comissões.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="users"></i>
                            </div>
                            <h4>Multiusuário</h4>
                            <p>Níveis de acesso personalizados para cada colaborador, garantindo que cada um acesse apenas o
                                necessário.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="refresh-cw"></i>
                            </div>
                            <h4>Integração Empresarial</h4>
                            <p>Sincronize com ERPs modernos, e-commerces populares e APIs de pagamentos sem atritos.</p>
                        </div>

                        <div class="func-card reveal">
                            <div class="func-icon">
                                <i data-lucide="shield-check"></i>
                            </div>
                            <h4>Segurança de Dados</h4>
                            <p>Backup automático diário, criptografia ponta a ponta e total conformidade com as diretrizes
                                da LGPD.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-funcionalidades', MelinuxFuncionalidades);
