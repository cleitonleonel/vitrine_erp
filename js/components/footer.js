class MelinuxFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="footer">
                <div class="container footer-top">
                    <div class="footer-brand">
                        <a href="#" class="logo footer-logo">
                            <i data-lucide="terminal" class="logo-icon"></i>
                            <span>MeLinux<span>7.0</span></span>
                        </a>
                        <p class="brand-desc">
                            Uma solução ERP sob medida para otimização e produtividade das pequenas e médias empresas.
                        </p>
                        <div class="social-links">
                            <a href="#" aria-label="LinkedIn"><i data-lucide="linkedin"></i></a>
                            <a href="#" aria-label="Instagram"><i data-lucide="instagram"></i></a>
                            <a href="#" aria-label="Github"><i data-lucide="github"></i></a>
                        </div>
                    </div>
                    <div class="footer-links">
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li><a href="#home">Início</a></li>
                            <li><a href="#sobre">Sobre o ERP</a></li>
                            <li><a href="#funcionalidades">Funcionalidades</a></li>
                            <li><a href="#beneficios">Benefícios</a></li>
                            <li><a href="#demonstracao">Demonstração</a></li>
                        </ul>
                    </div>
                    <div class="footer-links">
                        <h4>Institucional</h4>
                        <ul>
                            <li><a href="#">Projeto de Ação Extensionista</a></li>
                            <li><a href="#">Termos de Uso</a></li>
                            <li><a href="#">Política de Privacidade</a></li>
                            <li><a href="#">Parceiros</a></li>
                            <li><a href="https://faesa.br" target="_blank">FAESA</a></li>
                        </ul>
                    </div>
                    <div class="footer-contact">
                        <h4>Fale Conosco</h4>
                        <p><i data-lucide="mail"></i> contato@otmasolucoes.com.br</p>
                        <p><i data-lucide="phone"></i> (27) 99223-0428</p>
                        <p><i data-lucide="clock"></i> Seg - Sex: 8h às 18h</p>
                    </div>
                </div>
                <div class="footer-bottom">
                    <div class="container footer-bottom-wrapper">
                        <p>&copy; 2026 MeLinux 7.0. Desenvolvido para fins Acadêmicos/Extensão - ADS em parceria com OTMA
                            Soluções. Todos os direitos reservados.</p>
                        <p>Orientador: Prof. Lorena.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}
customElements.define('melinux-footer', MelinuxFooter);
