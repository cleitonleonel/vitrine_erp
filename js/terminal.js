document.addEventListener('DOMContentLoaded', () => {
    const { clientDatabase, productDatabase, menuIds: menus } = window.MeLinuxTerminalData;
    const a11y = window.MeLinuxTerminalA11y;
    const STATE = {
        LOGIN: 'LOGIN',
        WORKSPACE: 'WORKSPACE',
        MENU_OPEN: 'MENU_OPEN',
        POPUP: 'POPUP'
    };
    let currentState = STATE.LOGIN;
    let activeMenuIndex = 0;
    let activeDropdownIndex = 0;
    let activePopupId = null;
    let activeClientRowIndex = 0;
    let activeProductRowIndex = 0;
    let posCart = [];
    let posItemCounter = 1;
    let activePosInputId = 'pos-item-code';
    const viewLogin = document.getElementById('view-login');
    const viewSystem = document.getElementById('view-system');
    const terminalContainer = document.getElementById('terminal-container');
    const inputUsername = document.getElementById('input-username').querySelector('input');
    const inputPassword = document.getElementById('input-password').querySelector('input');
    const menuElements = menus.map(m => document.getElementById(`menu-${m}`));
    const dropdownElements = menus.map(m => document.getElementById(`dropdown-${m}`));
    const popupAboutCompany = document.getElementById('popup-about-company');
    const popupAboutProject = document.getElementById('popup-about-project');
    const popupClients = document.getElementById('popup-clients');
    const popupProducts = document.getElementById('popup-products');
    const popupPOS = document.getElementById('popup-pos');
    const popupNotification = document.getElementById('popup-notification');
    const posInputCode = document.getElementById('pos-item-code').querySelector('input');
    const posInputQty = document.getElementById('pos-item-qty').querySelector('input');
    const posProductDesc = document.getElementById('pos-product-desc');
    const posProductPrice = document.getElementById('pos-product-price');
    const posInvoiceItems = document.getElementById('pos-invoice-items');
    const posSubtotal = document.getElementById('pos-subtotal');
    const posTotalPayable = document.getElementById('pos-total-payable');
    const btnAddPosItem = document.getElementById('btn-add-pos-item');
    const btnToggleFullscreen = document.getElementById('btn-toggle-fullscreen');
    const clientRows = document.querySelectorAll('#table-clients tbody tr');
    const productRows = document.querySelectorAll('#table-products tbody tr');
    function updateClocks() {
        const timeObj = a11y.formatTerminalClock();
        const loginDateNode = document.getElementById('login-date');
        const systemClockNode = document.getElementById('system-clock');
        if (loginDateNode) loginDateNode.textContent = timeObj.loginDate;
        if (systemClockNode) systemClockNode.textContent = timeObj.systemClock;
    }
    setInterval(updateClocks, 1000);
    updateClocks();
    if (inputUsername) inputUsername.focus();
    a11y.applyTerminalAccessibility({
        terminalContainer,
        menuBar: document.getElementById('system-menu-bar'),
        menuElements,
        dropdownElements,
        popupElements: [popupAboutCompany, popupAboutProject, popupClients, popupProducts, popupPOS, popupNotification],
        clientRows,
        productRows,
        posInputs: { code: posInputCode, qty: posInputQty },
        btnAddPosItem,
        btnToggleFullscreen
    });
    if (posInputCode) {
        posInputCode.addEventListener('input', handlePOSCodeChange);
    }
    window.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 'Enter') {
            e.preventDefault();
            toggleBrowserFullscreen();
            return;
        }
        const keysToPrevent = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'F2', 'F10'];
        if (keysToPrevent.includes(e.key)) {
            e.preventDefault();
        }
        switch (currentState) {
            case STATE.LOGIN:
                handleLoginKeys(e);
                break;
            case STATE.WORKSPACE:
                handleWorkspaceKeys(e);
                break;
            case STATE.MENU_OPEN:
                handleMenuOpenKeys(e);
                break;
            case STATE.POPUP:
                handlePopupKeys(e);
                break;
        }
    });
    function handleLoginKeys(e) {
        if (e.key === 'Tab') {
            if (document.activeElement === inputUsername) {
                inputPassword.focus();
            } else {
                inputUsername.focus();
            }
        }
        else if (e.key === 'Enter') {
            if (document.activeElement === inputUsername && inputUsername.value.trim() === '') {
                inputPassword.focus();
            } else {
                performLogin();
            }
        }
    }
    function handleWorkspaceKeys(e) {
        if (e.key === 'ArrowRight') {
            changeActiveMenu(1);
        } 
        else if (e.key === 'ArrowLeft') {
            changeActiveMenu(-1);
        }
        else if (e.key === 'ArrowDown' || e.key === 'Enter') {
            openDropdownMenu();
        }
        else {
            const char = e.key.toLowerCase();
            if (char === 'c') { selectMenuIndex(0); openDropdownMenu(); }
            else if (char === 'm') { selectMenuIndex(1); openDropdownMenu(); }
            else if (char === 'v') { selectMenuIndex(2); openDropdownMenu(); }
            else if (char === 's') { selectMenuIndex(3); openDropdownMenu(); }
            else if (char === 'f') { selectMenuIndex(4); openDropdownMenu(); }
            else if (char === 'g') { selectMenuIndex(5); openDropdownMenu(); }
            else if (char === 'o') { selectMenuIndex(6); openDropdownMenu(); }
            else if (char === 'r') { selectMenuIndex(7); openDropdownMenu(); }
        }
    }
    function handleMenuOpenKeys(e) {
        const activeDropdown = dropdownElements[activeMenuIndex];
        const items = activeDropdown.querySelectorAll('.dropdown-item');
        if (e.key === 'ArrowDown') {
            changeActiveDropdownItem(items, 1);
        }
        else if (e.key === 'ArrowUp') {
            changeActiveDropdownItem(items, -1);
        }
        else if (e.key === 'ArrowRight') {
            closeDropdownMenu();
            changeActiveMenu(1);
            openDropdownMenu();
        }
        else if (e.key === 'ArrowLeft') {
            closeDropdownMenu();
            changeActiveMenu(-1);
            openDropdownMenu();
        }
        else if (e.key === 'Escape') {
            closeDropdownMenu();
        }
        else if (e.key === 'Enter') {
            const selectedItem = items[activeDropdownIndex];
            if (selectedItem) {
                triggerDropdownAction(selectedItem.getAttribute('data-action'));
            }
        }
    }
    function handlePopupKeys(e) {
        if (e.key === 'Escape') {
            closeActivePopup();
            return;
        }
        if (activePopupId === 'popup-clients') {
            handleClientPopupKeys(e);
        } 
        else if (activePopupId === 'popup-products') {
            handleProductPopupKeys(e);
        }
        else if (activePopupId === 'popup-pos') {
            handlePOSPopupKeys(e);
        }
        else if (activePopupId === 'popup-notification') {
            if (e.key === 'Enter' || e.key === 'Escape') {
                closeActivePopup();
            }
        }
        else {
            closeActivePopup();
        }
    }
    function performLogin() {
        const username = inputUsername.value.trim() || "HELDER";
        document.getElementById('operator-name').textContent = username.toUpperCase();
        document.getElementById('footer-operator-name').textContent = username.toUpperCase();
        viewLogin.classList.remove('active');
        viewSystem.classList.add('active');
        currentState = STATE.WORKSPACE;
        selectMenuIndex(0);
        a11y.announce(`Login efetuado com sucesso como ${username}. Bem-vindo ao MeLinux.`);
    }
    function selectMenuIndex(index) {
        menuElements.forEach(el => el.classList.remove('active'));
        menuElements[index].classList.add('active');
        activeMenuIndex = index;
        a11y.updateMenuAccessibility(menuElements, index);
    }
    function changeActiveMenu(direction) {
        let newIndex = activeMenuIndex + direction;
        if (newIndex >= menus.length) newIndex = 0;
        if (newIndex < 0) newIndex = menus.length - 1;
        selectMenuIndex(newIndex);
    }
    function openDropdownMenu() {
        dropdownElements.forEach(el => el.classList.remove('active'));
        const dropdown = dropdownElements[activeMenuIndex];
        dropdown.classList.add('active');
        const items = dropdown.querySelectorAll('.dropdown-item');
        items.forEach(el => el.classList.remove('active'));
        if (items.length > 0) {
            items[0].classList.add('active');
            activeDropdownIndex = 0;
        }
        currentState = STATE.MENU_OPEN;
        a11y.updateDropdownAccessibility(dropdownElements, activeMenuIndex, 0);
    }
    function closeDropdownMenu() {
        dropdownElements.forEach(el => el.classList.remove('active'));
        currentState = STATE.WORKSPACE;
        a11y.updateDropdownAccessibility(dropdownElements, -1);
    }
    function changeActiveDropdownItem(items, direction) {
        items[activeDropdownIndex].classList.remove('active');
        let newIndex = activeDropdownIndex + direction;
        if (newIndex >= items.length) newIndex = 0;
        if (newIndex < 0) newIndex = items.length - 1;
        items[newIndex].classList.add('active');
        activeDropdownIndex = newIndex;
        a11y.updateDropdownAccessibility(dropdownElements, activeMenuIndex, newIndex);
    }
    function triggerDropdownAction(action) {
        closeDropdownMenu();
        if (action === 'action-logout') {
            a11y.setComponentValue(document.getElementById('input-username'), '');
            a11y.setComponentValue(document.getElementById('input-password'), '');
            viewSystem.classList.remove('active');
            viewLogin.classList.add('active');
            inputUsername.focus();
            currentState = STATE.LOGIN;
            a11y.announce('Sessão encerrada.');
        }
        else if (action === 'open-about-company') {
            showPopup('popup-about-company');
        }
        else if (action === 'open-about-project') {
            showPopup('popup-about-project');
        }
        else if (action === 'open-clients') {
            showPopup('popup-clients');
            initClientPopup();
        }
        else if (action === 'open-products') {
            showPopup('popup-products');
            initProductPopup();
        }
        else if (action === 'open-pos') {
            showPopup('popup-pos');
            initPOSPopup();
        }
        else if (action === 'not-implemented') {
            showNotificationAlert("MÓDULO DE HOMOLOGAÇÃO", "Esta funcionalidade está desativada na base de demonstração universitária da OTMA.");
        }
    }
    function showPopup(id) {
        closeActivePopup();
        const popup = document.getElementById(id);
        if (popup) {
            popup.classList.add('active');
            activePopupId = id;
            currentState = STATE.POPUP;
            a11y.setPopupAccessibility(popup, true);
            a11y.focusFirstFocusable(popup);
        }
    }
    function closeActivePopup() {
        if (activePopupId) {
            const popup = document.getElementById(activePopupId);
            if (popup) {
                popup.classList.remove('active');
                a11y.setPopupAccessibility(popup, false);
            }
            activePopupId = null;
            currentState = STATE.WORKSPACE;
            a11y.announce('Janela fechada.');
        }
    }
    function showNotificationAlert(title, message) {
        const titleNode = document.getElementById('notification-title');
        const messageNode = document.getElementById('notification-message');
        if (titleNode) titleNode.textContent = title;
        if (messageNode) messageNode.textContent = message;
        showPopup('popup-notification');
    }
    function initClientPopup() {
        activeClientRowIndex = 0;
        updateClientTableHighlight();
        loadClientDetails();
    }
    function updateClientTableHighlight() {
        clientRows.forEach((row, idx) => {
            if (idx === activeClientRowIndex) {
                row.classList.add('active');
                row.scrollIntoView({ block: 'nearest' });
            } else {
                row.classList.remove('active');
            }
        });
        a11y.updateTableAccessibility(clientRows, activeClientRowIndex);
    }
    function loadClientDetails() {
        const activeRow = clientRows[activeClientRowIndex];
        if (!activeRow) return;
        const clientId = activeRow.getAttribute('data-id');
        const client = clientDatabase[clientId];
        const detailPane = document.getElementById('client-detail-content');
        if (detailPane) {
            detailPane.innerHTML = a11y.renderClientDetailsHtml(client);
        }
    }
    function handleClientPopupKeys(e) {
        if (e.key === 'ArrowDown') {
            if (activeClientRowIndex < clientRows.length - 1) {
                activeClientRowIndex++;
                updateClientTableHighlight();
                loadClientDetails();
            }
        }
        else if (e.key === 'ArrowUp') {
            if (activeClientRowIndex > 0) {
                activeClientRowIndex--;
                updateClientTableHighlight();
                loadClientDetails();
            }
        }
        else if (e.key === 'Enter') {
            const activeRow = clientRows[activeClientRowIndex];
            if (activeRow) {
                activeRow.style.backgroundColor = '#00ff00';
                activeRow.style.color = '#000';
                setTimeout(() => {
                    activeRow.style.backgroundColor = '';
                    activeRow.style.color = '';
                    updateClientTableHighlight();
                }, 300);
            }
        }
    }
    function initProductPopup() {
        activeProductRowIndex = 0;
        updateProductTableHighlight();
    }
    function updateProductTableHighlight() {
        productRows.forEach((row, idx) => {
            if (idx === activeProductRowIndex) {
                row.classList.add('active');
                row.scrollIntoView({ block: 'nearest' });
            } else {
                row.classList.remove('active');
            }
        });
        a11y.updateTableAccessibility(productRows, activeProductRowIndex);
    }
    function handleProductPopupKeys(e) {
        if (e.key === 'ArrowDown') {
            if (activeProductRowIndex < productRows.length - 1) {
                activeProductRowIndex++;
                updateProductTableHighlight();
            }
        }
        else if (e.key === 'ArrowUp') {
            if (activeProductRowIndex > 0) {
                activeProductRowIndex--;
                updateProductTableHighlight();
            }
        }
    }
    function initPOSPopup() {
        posCart = [];
        posItemCounter = 1;
        activePosInputId = 'pos-item-code';
        a11y.setComponentValue(document.getElementById('pos-item-code'), '');
        a11y.setComponentValue(document.getElementById('pos-item-qty'), '1');
        posProductDesc.textContent = 'DIGITE O CÓDIGO DO ITEM';
        posProductPrice.textContent = 'R$ 0,00';
        updatePOSInvoiceTable();
        setTimeout(() => {
            posInputCode.focus();
        }, 100);
    }
    function handlePOSCodeChange() {
        const code = posInputCode.value.trim();
        const product = productDatabase[code];
        if (product) {
            posProductDesc.textContent = product.desc;
            posProductPrice.textContent = a11y.formatCurrencyBRL(product.price);
        } else {
            posProductDesc.textContent = 'PRODUTO NÃO LOCALIZADO';
            posProductPrice.textContent = 'R$ 0,00';
        }
    }
    function handlePOSPopupKeys(e) {
        if (e.key === 'Tab') {
            if (activePosInputId === 'pos-item-code') {
                activePosInputId = 'pos-item-qty';
                posInputQty.focus();
                posInputQty.select();
            } else {
                activePosInputId = 'pos-item-code';
                posInputCode.focus();
                posInputCode.select();
            }
            return;
        }
        if (e.key === 'Enter') {
            addPOSItemToCart();
            return;
        }
        if (e.key === 'F2') {
            initPOSPopup();
            return;
        }
        if (e.key === 'F10') {
            finalizePOSSale();
            return;
        }
    }
    function addPOSItemToCart() {
        const code = posInputCode.value.trim();
        const qty = parseInt(posInputQty.value.trim(), 10);
        if (isNaN(qty) || qty <= 0) {
            showNotificationAlert("QUANTIDADE INVÁLIDA", "A quantidade informada precisa ser maior que zero.");
            setTimeout(() => {
                showPopup('popup-pos');
                posInputQty.focus();
                posInputQty.select();
            }, 1000);
            return;
        }
        const product = productDatabase[code];
        if (!product) {
            showNotificationAlert("PRODUTO NÃO ENCONTRADO", "Código inválido. Digite um código de produto cadastrado (001 a 005).");
            setTimeout(() => {
                showPopup('popup-pos');
                posInputCode.focus();
                posInputCode.select();
            }, 1000);
            return;
        }
        const total = qty * product.price;
        posCart.push({
            item: posItemCounter++,
            code: code,
            desc: product.desc,
            qty: qty,
            price: product.price,
            total: total
        });
        a11y.setComponentValue(document.getElementById('pos-item-code'), '');
        a11y.setComponentValue(document.getElementById('pos-item-qty'), '1');
        posProductDesc.textContent = 'DIGITE O CÓDIGO DO ITEM';
        posProductPrice.textContent = 'R$ 0,00';
        updatePOSInvoiceTable();
        activePosInputId = 'pos-item-code';
        posInputCode.focus();
    }
    function updatePOSInvoiceTable() {
        const invoiceData = a11y.renderPosInvoiceHtml(posCart);
        posInvoiceItems.innerHTML = invoiceData.html;
        posInvoiceItems.scrollTop = posInvoiceItems.scrollHeight;
        posSubtotal.textContent = a11y.formatCurrencyBRL(invoiceData.subtotal);
        posTotalPayable.textContent = a11y.formatCurrencyBRL(invoiceData.subtotal);
    }
    function finalizePOSSale() {
        if (posCart.length === 0) {
            showNotificationAlert("CUPOM VAZIO", "Não há itens lançados no caixa para faturamento.");
            setTimeout(() => {
                showPopup('popup-pos');
                posInputCode.focus();
            }, 1000);
            return;
        }
        const totalValue = posCart.reduce((sum, item) => sum + item.total, 0);
        const totalItems = posCart.length;
        showNotificationAlert(
            "CUPOM FISCAL EMITIDO", 
            `Venda faturada com sucesso!\nValor total: ${a11y.formatCurrencyBRL(totalValue)}\nItens lançados: ${totalItems}\nNFC-e enviada para a SEFAZ.`
        );
        initPOSPopup();
    }
    if (btnAddPosItem) {
        btnAddPosItem.addEventListener('click', () => {
            if (currentState === STATE.POPUP && activePopupId === 'popup-pos') {
                addPOSItemToCart();
            }
        });
    }
    function toggleBrowserFullscreen() {
        document.body.classList.toggle('fullscreen-mode');
        const btn = document.getElementById('btn-toggle-fullscreen');
        if (btn) {
            if (document.body.classList.contains('fullscreen-mode')) {
                btn.textContent = "[ALT + ENTER] Restaurar Tela";
            } else {
                btn.textContent = "[ALT + ENTER] Maximizar Tela";
            }
        }
    }
    if (btnToggleFullscreen) {
        btnToggleFullscreen.addEventListener('click', toggleBrowserFullscreen);
    }
    const screenGlass = document.querySelector('.screen-glass');
    if (screenGlass) {
        screenGlass.addEventListener('dblclick', toggleBrowserFullscreen);
    }
    window.addEventListener('tui-close', () => {
        closeActivePopup();
    });
    if (posInputCode) {
        posInputCode.addEventListener('focus', () => {
            activePosInputId = 'pos-item-code';
        });
    }
    if (posInputQty) {
        posInputQty.addEventListener('focus', () => {
            activePosInputId = 'pos-item-qty';
        });
    }
});
