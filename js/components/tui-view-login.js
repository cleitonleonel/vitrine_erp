class TUIViewLogin extends HTMLElement {
    connectedCallback() {
        this.className = "terminal-view active";
        this.id = "view-login";
        this.innerHTML = `
            <div class="login-header-banner">
                O T M A   S O L U C O E S   L T D A
            </div>
            <div class="login-body">
                <div class="login-system-title">MeLinux 7.0</div>
                <div class="login-box">
                    <div class="login-box-title">CONTROLE DE ACESSO AO SISTEMA</div>
                    <div class="login-box-content">
                        <p class="login-help-text">Suporte: (27) 99223-0428 ou (27) 99226-1381</p>
                        <p class="login-email-text">Email: contato@otmasolucoes.com.br</p>
                        <div class="login-form-group">
                            <label for="input-username">Usuário:</label>
                            <tui-input id="input-username" maxlength="15" autofocus></tui-input>
                        </div>
                        <div class="login-form-group">
                            <label for="input-password">Senha..:</label>
                            <tui-input id="input-password" type="password" maxlength="15"></tui-input>
                        </div>
                        <div class="login-btn-row">
                            <span class="retro-legend">Pressione [ENTER] para entrar</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="login-footer-banner">
                <span></span>
                <span>Sistema Operacional Linux</span>
                <span id="login-date">27/05/26 QUA</span>
            </div>
        `;
    }
}
customElements.define('tui-view-login', TUIViewLogin);
