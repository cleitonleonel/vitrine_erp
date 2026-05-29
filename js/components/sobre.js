class MelinuxSobre extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="sobre" class="sobre-section section-padding">
                <div class="container">
                    <div class="section-header text-center reveal">
                        <span class="section-tag">O que é o MeLinux?</span>
                        <h2>Estabilidade industrial e agilidade operacional</h2>
                        <p class="section-subtitle">
                            Desenvolvido pela OTMA Soluções em parceria com o projeto acadêmico de ação extensionista, o MeLinux é um
                            ERP baseado em Terminal (TUI) focado em velocidade operacional, eliminando lentidões e falhas de
                            conexão de navegadores.
                        </p>
                    </div>
                    <div class="sobre-grid">
                        <div class="sobre-card glass-panel reveal">
                            <div class="card-icon-wrapper">
                                <i data-lucide="zap"></i>
                            </div>
                            <h3>Foco em Automação</h3>
                            <p>Elimine tarefas manuais repetitivas. Configure fluxos automatizados para emissão de notas,
                                conciliação bancária e alertas de estoque baixo.</p>
                        </div>
                        <div class="sobre-card glass-panel reveal delay-1">
                            <div class="card-icon-wrapper">
                                <i data-lucide="trending-up"></i>
                            </div>
                            <h3>Gestão Financeira Integral</h3>
                            <p>Controle o fluxo de caixa, contas a pagar e a receber de forma clara. Saiba exatamente de
                                onde vem e para onde vai o dinheiro da sua empresa.</p>
                        </div>
                        <div class="sobre-card glass-panel reveal delay-2">
                            <div class="card-icon-wrapper">
                                <i data-lucide="package"></i>
                            </div>
                            <h3>Estoque sob Controle</h3>
                            <p>Atualização em tempo real de entradas e saídas. Evite perda de vendas ou capital parado com
                                nossa análise inteligente de reposição.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-sobre', MelinuxSobre);
