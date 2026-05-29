class TUIInput extends HTMLElement {
    connectedCallback() {
        const id = this.getAttribute('id') || '';
        const width = this.getAttribute('width') || '100%';
        const maxlength = this.getAttribute('maxlength') || '';
        const type = this.getAttribute('type') || 'text';
        const value = this.getAttribute('value') || '';
        const autofocus = this.hasAttribute('autofocus');
        this.className = "retro-input-wrapper";
        this.style.width = width;
        this.innerHTML = `
            <input type="${type}" autocomplete="off" 
                   ${maxlength ? `maxlength="${maxlength}"` : ''} 
                   value="${value}" 
                   ${autofocus ? 'autofocus' : ''}>
            <span class="retro-cursor"></span>
        `;
        const input = this.querySelector('input');
        const cursor = this.querySelector('.retro-cursor');
        this.updateCursor = () => {
            const textLength = input.value.length;
            const offset = 6 + (textLength * 8.2);
            cursor.style.left = `${offset}px`;
        };
        input.addEventListener('input', () => {
            this.updateCursor();
            this.dispatchEvent(new Event('input', { bubbles: true }));
        });
        input.addEventListener('focus', () => {
            cursor.style.display = 'block';
            this.updateCursor();
        });
        input.addEventListener('blur', () => {
            cursor.style.display = 'none';
        });
        this.updateCursor();
        this.focus = () => input.focus();
        this.select = () => input.select();
    }
    get value() {
        const input = this.querySelector('input');
        return input ? input.value : '';
    }
    set value(val) {
        const input = this.querySelector('input');
        if (input) {
            input.value = val;
            if (this.updateCursor) {
                this.updateCursor();
            }
        }
    }
}
customElements.define('tui-input', TUIInput);
