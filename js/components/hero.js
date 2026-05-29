class MelinuxHero extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="home" class="hero-section">
                <div class="hero-bg-glow"></div>
                <div class="container hero-container">
                    <div class="hero-content reveal">
                        <span class="badge"><i data-lucide="terminal"></i> Parceria de Ação Extensionista ADS x OTMA Soluções</span>
                        <h1 class="hero-title">
                            A velocidade do terminal com a robustez do <span class="gradient-text">Linux</span> na gestão do
                            seu negócio.
                        </h1>
                        <p class="hero-subtitle">
                            MeLinux 7.0 é o ERP de alta performance projetado para PMEs que buscam agilidade extrema e
                            estabilidade industrial. Operação 100% via teclado para vendas de balcão e controle ágil de
                            estoque.
                        </p>
                        <div class="hero-actions">
                            <a href="#contato" class="btn btn-primary btn-icon">
                                <span>Solicitar demonstração</span>
                                <i data-lucide="arrow-right"></i>
                            </a>
                            <a href="https://wa.me/5527992230428" target="_blank" class="btn btn-secondary btn-icon">
                                <i data-lucide="message-square"></i>
                                <span>Falar com especialista</span>
                            </a>
                        </div>
                        <div class="hero-trust">
                            <div class="trust-avatars">
                                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Cliente">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Cliente">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Cliente">
                            </div>
                            <p class="trust-text">Homologado e ativo em mais de <strong>20+ empresas</strong> de logística,
                                indústria, varejo e comércio.</p>
                        </div>
                    </div>
                    <div class="hero-visual reveal delay-2">
                        <div class="terminal-window">
                            <div class="terminal-header">
                                <span>MeLinux 7.0</span>
                                <span>OTMA SOLUCOES LTDA</span>
                                <span>OTMA</span>
                            </div>
                            <div class="terminal-body">
                                <div class="terminal-watermark">
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                    <span>MeLinux 7.0</span>
                                </div>
                                <div class="terminal-popup">
                                    <div class="terminal-popup-title">O T M A   S O L U C O E S   L T D A</div>
                                    <div class="terminal-popup-content">
                                        <p style="margin-bottom: 8px;">Suporte: (27) 99223-0428 ou (27) 99226-1381</p>
                                        <p style="margin-bottom: 14px;">Email: contato@otmasolucoes.com.br</p>
                                        <div class="terminal-row">
                                            <span>Usuário:</span>
                                            <span class="terminal-input-blue"
                                                style="border-left: 6px solid #00ff00;"></span>
                                        </div>
                                        <div class="terminal-row" style="margin-top: 6px;">
                                            <span>Senha:</span>
                                            <span class="terminal-input-grey"></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="terminal-footer">
                                <span></span>
                                <span>Sistema Operacional Linux</span>
                                <span>27/05/26 QUA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-hero', MelinuxHero);
