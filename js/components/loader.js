class MelinuxLoader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <div id="loader" class="loader-container">
                <div class="loader-spinner"></div>
                <p class="loader-text">Carregando MeLinux ERP...</p>
            </div>
        `;
    }
}
customElements.define('melinux-loader', MelinuxLoader);
