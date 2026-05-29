class MelinuxDepoimentos extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="depoimentos" class="depoimentos-section section-padding">
                <div class="container">
                    <div class="section-header text-center reveal">
                        <span class="section-tag">Histórias de Sucesso</span>
                        <h2>O que dizem os empresários parceiros</h2>
                        <p class="section-subtitle">
                            Empresas que otimizaram suas operações e alcançaram novos patamares de organização conosco.
                        </p>
                    </div>
                    
                    <div class="depoimentos-grid">
                        <!-- Depoimento 1 -->
                        <div class="depoimento-card glass-panel reveal">
                            <div class="rating">
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                            </div>
                            <p class="depoimento-text">
                                "A implantação do MeLinux mudou radicalmente nossa expedição de carga. A operação 100% por
                                teclado nos balcões é extremamente rápida, e a estabilidade do servidor Linux nos garante
                                zero interrupções."
                            </p>
                            <div class="depoimento-author">
                                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Roberto Dias">
                                <div class="author-info">
                                    <h5>Roberto Dias</h5>
                                    <p>Diretor de Operações na Dias Distribuidores</p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Depoimento 2 -->
                        <div class="depoimento-card glass-panel reveal delay-1">
                            <div class="rating">
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                            </div>
                            <p class="depoimento-text">
                                "O suporte técnico é excepcional, rápido e atencioso.
                                O módulo financeiro nos dá relatórios de fluxo de caixa em segundos que antes demoravam dias
                                para serem consolidados manualmente."
                            </p>
                            <div class="depoimento-author">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Clara Mendes">
                                <div class="author-info">
                                    <h5>Clara Mendes</h5>
                                    <p>Fundadora da Loja Verde & Co.</p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Depoimento 3 -->
                        <div class="depoimento-card glass-panel reveal delay-2">
                            <div class="rating">
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                                <i data-lucide="star" class="star-fill"></i>
                            </div>
                            <p class="depoimento-text">
                                "Como PME em logística, precisávamos de um sistema leve. O MeLinux atendeu perfeitamente. O
                                terminal PuTTY é super veloz, consome quase nada de internet e roda muito firme."
                            </p>
                            <div class="depoimento-author">
                                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&h=100&q=80"
                                    alt="Ricardo Santos">
                                <div class="author-info">
                                    <h5>Ricardo Santos</h5>
                                    <p>CEO da Inovação Eletrônicos</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-depoimentos', MelinuxDepoimentos);
