class MelinuxFaq extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section id="faq" class="faq-section section-padding alt-bg">
                <div class="container">
                    <div class="section-header text-center reveal">
                        <span class="section-tag">Dúvidas Frequentes</span>
                        <h2>Perguntas frequentes sobre o sistema</h2>
                        <p class="section-subtitle">
                            Esclareça os principais pontos sobre implantação, suporte, segurança e funcionamento do MeLinux
                            7.0.
                        </p>
                    </div>
                    <div class="faq-accordion reveal">
                        <!-- FAQ 1 -->
                        <div class="faq-item">
                            <button class="faq-question">
                                <span>Como funciona o suporte técnico e a consultoria?</span>
                                <i data-lucide="plus" class="faq-icon"></i>
                            </button>
                            <div class="faq-answer">
                                <p>O MeLinux 7.0 (desenvolvido pela OTMA Soluções) conta com suporte e consultoria
                                    aprimorados. Oferecemos suporte
                                    técnico para modelagem, testes de carga, migração de dados antigos e treinamento de
                                    equipe sem custo adicional para os parceiros do projeto.</p>
                            </div>
                        </div>
                        <!-- FAQ 2 -->
                        <div class="faq-item">
                            <button class="faq-question">
                                <span>O MeLinux atende à legislação fiscal brasileira?</span>
                                <i data-lucide="plus" class="faq-icon"></i>
                            </button>
                            <div class="faq-answer">
                                <p>Sim. O ERP está preparado para a emissão de Notas Fiscais de Serviço Eletrônicas (NFS-e)
                                    e Notas Fiscais de Consumidor (NFC-e), além de possuir módulos de conciliação e
                                    relatórios para contabilidade que facilitam o envio de obrigações acessórias.</p>
                            </div>
                        </div>
                        <!-- FAQ 3 -->
                        <div class="faq-item">
                            <button class="faq-question">
                                <span>Os meus dados comerciais estarão seguros?</span>
                                <i data-lucide="plus" class="faq-icon"></i>
                            </button>
                            <div class="faq-answer">
                                <p>Com certeza. Utilizamos infraestrutura cloud moderna, criptografia SSL/TLS em todas as
                                    conexões, backups diários automatizados e rotinas rígidas de isolamento de banco de
                                    dados para garantir total conformidade com a LGPD.</p>
                            </div>
                        </div>
                        <!-- FAQ 4 -->
                        <div class="faq-item">
                            <button class="faq-question">
                                <span>É possível migrar dados de planilhas ou de outro sistema?</span>
                                <i data-lucide="plus" class="faq-icon"></i>
                            </button>
                            <div class="faq-answer">
                                <p>Sim! Temos uma ferramenta de importação integrada que aceita arquivos CSV/Excel
                                    estruturados de clientes, fornecedores e estoques. Nossa equipe de extensão também
                                    auxilia na migração no momento da implantação inicial do ERP.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('melinux-faq', MelinuxFaq);
