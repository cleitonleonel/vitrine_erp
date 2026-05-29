class MelinuxNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header class="navbar" id="navbar">
                <div class="nav-container">
                    <a href="#" class="logo">
                        <i data-lucide="terminal" class="logo-icon"></i>
                        <span>MeLinux<span>7.0</span></span>
                    </a>
                    <nav class="nav-menu" id="nav-menu">
                        <ul>
                            <li><a href="#home" class="nav-link active">Início</a></li>
                            <li><a href="#sobre" class="nav-link">Sobre</a></li>
                            <li><a href="#funcionalidades" class="nav-link">Funcionalidades</a></li>
                            <li><a href="#beneficios" class="nav-link">Benefícios</a></li>
                            <li><a href="#demonstracao" class="nav-link">Demonstração</a></li>
                            <li><a href="#depoimentos" class="nav-link">Depoimentos</a></li>
                            <li><a href="#faq" class="nav-link">FAQ</a></li>
                            <li><a href="#contato" class="nav-link btn-contact-nav">Falar com Consultor</a></li>
                        </ul>
                    </nav>
                    <div class="nav-actions">
                        <!-- Theme Toggle Button -->
                        <button id="theme-toggle" class="theme-btn" aria-label="Alternar tema">
                            <i data-lucide="moon" class="theme-icon-dark"></i>
                            <i data-lucide="sun" class="theme-icon-light hidden"></i>
                        </button>
                        <!-- Mobile Menu Button -->
                        <button class="mobile-menu-toggle" id="mobile-toggle" aria-label="Abrir menu">
                            <i data-lucide="menu" class="icon-menu"></i>
                            <i data-lucide="x" class="icon-close hidden"></i>
                        </button>
                    </div>
                </div>
            </header>
        `;
    }
}
customElements.define('melinux-navbar', MelinuxNavbar);
