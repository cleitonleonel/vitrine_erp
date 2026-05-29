class MelinuxWhatsapp extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `

            <a href="https://wa.me/5527992230428" target="_blank" class="whatsapp-float-btn"
                aria-label="Fale conosco no WhatsApp">
                <i data-lucide="message-circle" class="whatsapp-icon"></i>
                <span class="tooltip-whatsapp">Falar com Consultor</span>
            </a>
        `;
    }
}
customElements.define('melinux-whatsapp', MelinuxWhatsapp);
