class MelinuxContato extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="contato" class="contato-section section-padding">
                <div class="container">
                    <div class="contato-wrapper">
                        <div class="contato-info reveal">
                            <span class="section-tag">Fale Conosco</span>
                            <h2>Pronto para elevar o nível da sua gestão?</h2>
                            <p class="section-text">
                                Preencha o formulário e nossa equipe de consultores entrará em contato para agendar uma
                                demonstração detalhada e personalizada do sistema, sem custos ou compromisso.
                            </p>
                            <div class="contato-details">
                                <div class="detail-item">
                                    <div class="detail-icon"><i data-lucide="phone"></i></div>
                                    <div>
                                        <h5>Telefone / WhatsApp</h5>
                                        <p>(27) 99223-0428</p>
                                    </div>
                                </div>
                                <div class="detail-item">
                                    <div class="detail-icon"><i data-lucide="mail"></i></div>
                                    <div>
                                        <h5>E-mail</h5>
                                        <p>contato@otmasolucoes.com.br</p>
                                    </div>
                                </div>
                                <div class="detail-item">
                                    <div class="detail-icon"><i data-lucide="map-pin"></i></div>
                                    <div>
                                        <h5>Endereço</h5>
                                        <p>Rua Desmósthenes Nunes Vieira, 60, Alto lage - Cariacica, ES, 29151-260</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="contato-form-container glass-panel reveal delay-2">
                            <h3 class="form-title">Agende sua Demonstração</h3>
                            <form id="contact-form" novalidate>

                                <div id="form-alert" class="form-alert hidden"></div>
                                <div class="form-group">
                                    <label for="nome">Seu Nome completo *</label>
                                    <div class="input-wrapper">
                                        <i data-lucide="user" class="input-icon"></i>
                                        <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required>
                                    </div>
                                    <span class="error-msg" id="error-nome">Por favor, insira seu nome completo.</span>
                                </div>
                                <div class="form-group">
                                    <label for="empresa">Nome da Empresa *</label>
                                    <div class="input-wrapper">
                                        <i data-lucide="briefcase" class="input-icon"></i>
                                        <input type="text" id="empresa" name="empresa" placeholder="Sua empresa LTDA"
                                            required>
                                    </div>
                                    <span class="error-msg" id="error-empresa">Por favor, insira o nome da sua
                                        empresa.</span>
                                </div>
                                <div class="form-group">
                                    <label for="email">E-mail corporativo *</label>
                                    <div class="input-wrapper">
                                        <i data-lucide="mail" class="input-icon"></i>
                                        <input type="email" id="email" name="email" placeholder="seuemail@empresa.com.br"
                                            required>
                                    </div>
                                    <span class="error-msg" id="error-email">Insira um endereço de e-mail corporativo
                                        válido.</span>
                                </div>
                                <div class="form-group">
                                    <label for="telefone">WhatsApp / Telefone *</label>
                                    <div class="input-wrapper">
                                        <i data-lucide="phone-call" class="input-icon"></i>
                                        <input type="tel" id="telefone" name="telefone" placeholder="(27) 99999-9999"
                                            required>
                                    </div>
                                    <span class="error-msg" id="error-telefone">Insira um telefone/WhatsApp válido com
                                        DDD.</span>
                                </div>
                                <div class="form-group">
                                    <label for="mensagem">Mensagem / Observação</label>
                                    <div class="input-wrapper">
                                        <textarea id="mensagem" name="mensagem" rows="4"
                                            placeholder="Conte-nos brevemente sobre sua operação..."></textarea>
                                    </div>
                                </div>
                                <button type="submit" id="submit-btn" class="btn btn-primary btn-full btn-icon">
                                    <span>Enviar Solicitação</span>
                                    <i data-lucide="send"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-contato', MelinuxContato);
