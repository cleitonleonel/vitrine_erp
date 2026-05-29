class TUIInfoPopup extends HTMLElement {
    connectedCallback() {
        const id = this.getAttribute('id') || '';
        const title = this.getAttribute('title') || '';
        const banner = this.getAttribute('banner') || '';
        const style = this.getAttribute('style') || '';
        const content = this.innerHTML;
        this.className = "terminal-info-popup";
        if (style) {
            this.setAttribute('style', style);
        }
        const titleId = id ? (id.startsWith('popup-') ? id.substring(6) : id) + '-title' : '';
        this.innerHTML = `
            <div class="terminal-info-title" ${titleId ? `id="${titleId}"` : ''}>${title}</div>
            <div class="terminal-info-body">
                ${content}
            </div>
            <div class="terminal-info-yellow-banner">${banner}</div>
        `;
    }
}
customElements.define('tui-info-popup', TUIInfoPopup);
