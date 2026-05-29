class TUIWindow extends HTMLElement {
    connectedCallback() {
        const id = this.getAttribute('id') || '';
        const title = this.getAttribute('title') || '';
        const footer = this.getAttribute('footer') || '';
        const style = this.getAttribute('style') || '';
        const content = this.innerHTML;
        this.className = "terminal-window-popup";
        if (style) {
            this.setAttribute('style', style);
        }
        this.innerHTML = `
            <div class="window-popup-header">
                <span>${title}</span>
                <span class="window-popup-close-btn">[ESC]</span>
            </div>
            <div class="window-popup-body">
                ${content}
            </div>
            <div class="window-popup-footer">
                <span>${footer}</span>
            </div>
        `;
        const closeBtn = this.querySelector('.window-popup-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.classList.remove('active');
                this.dispatchEvent(new CustomEvent('tui-close', { bubbles: true }));
            });
        }
    }
}
customElements.define('tui-window', TUIWindow);
