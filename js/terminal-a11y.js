(function (window) {
    function escapeHtml(value) {
        return String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');
    }
    function formatCurrencyBRL(value) {
        const numericValue = Number(value) || 0;
        return `R$ ${numericValue.toFixed(2).replace('.', ',')}`;
    }
    function formatTerminalClock(date = new Date()) {
        const days = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
        const pad = (number) => String(number).padStart(2, '0');
        const dateStr = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${String(date.getFullYear()).substring(2)} ${days[date.getDay()]}`;
        const timeStr = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
        return {
            dateStr,
            timeStr,
            loginDate: `${dateStr} ${timeStr.substring(0, 5)}`,
            systemClock: `${dateStr} ${timeStr}`
        };
    }
    function setComponentValue(component, value) {
        if (!component) return;
        component.value = value;
        component.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function ensureAnnouncementRegion() {
        let region = document.getElementById('terminal-announcements');
        if (region) return region;
        region = document.createElement('div');
        region.id = 'terminal-announcements';
        region.className = 'sr-only';
        region.setAttribute('aria-live', 'polite');
        region.setAttribute('aria-atomic', 'true');
        document.body.appendChild(region);
        return region;
    }
    function announce(message) {
        const region = ensureAnnouncementRegion();
        region.textContent = '';
        window.setTimeout(() => {
            region.textContent = message;
        }, 0);
    }
    function renderClientDetailsHtml(client) {
        if (!client) {
            return '<p>Cliente não localizado.</p>';
        }
        return `
            <p><strong>Razão Social:</strong> ${escapeHtml(client.razao)}</p>
            <p><strong>CNPJ/CPF....:</strong> ${escapeHtml(client.cnpj)}  |  <strong>I.E.:</strong> ${escapeHtml(client.ie)}</p>
            <p><strong>Endereço....:</strong> ${escapeHtml(client.endereco)}</p>
            <p><strong>Bairro/Cidade:</strong> ${escapeHtml(client.bairro)} - ${escapeHtml(client.cidade)}</p>
            <p><strong>Regime Tribut:</strong> ${escapeHtml(client.regime)}</p>
            <p style="color: #00ff00;"><strong>Contatos.....:</strong> ${escapeHtml(client.contato)}</p>
        `;
    }
    function renderPosInvoiceHtml(cart) {
        if (!cart.length) {
            return {
                html: '<div class="invoice-empty-msg">CAIXA LIVRE - AGUARDANDO PRODUTOS</div>',
                subtotal: 0
            };
        }
        const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
        const html = cart.map((item, index) => {
            const isLast = index === cart.length - 1;
            return `
                <div class="invoice-item-row ${isLast ? 'new-added' : ''}">
                    <span style="width: 10%">${String(item.item).padStart(3, '0')}</span>
                    <span style="width: 15%">${escapeHtml(item.code)}</span>
                    <span style="width: 45%">${escapeHtml(item.desc)}</span>
                    <span style="width: 10%; text-align: right;">${item.qty}</span>
                    <span style="width: 10%; text-align: right;">${formatCurrencyBRL(item.price).replace('R$ ', '')}</span>
                    <span style="width: 10%; text-align: right;">${formatCurrencyBRL(item.total).replace('R$ ', '')}</span>
                </div>
            `;
        }).join('');
        return { html, subtotal };
    }
    function getFocusableElements(container) {
        if (!container) return [];
        return Array.from(container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )).filter((element) => !element.hasAttribute('disabled') && element.getAttribute('aria-hidden') !== 'true');
    }
    function updateMenuAccessibility(menuElements, activeIndex) {
        menuElements.forEach((menu, index) => {
            if (!menu) return;
            menu.setAttribute('aria-expanded', String(index === activeIndex));
            menu.setAttribute('aria-current', index === activeIndex ? 'true' : 'false');
        });
    }
    function updateDropdownAccessibility(dropdownElements, activeMenuIndex, activeDropdownIndex = 0) {
        dropdownElements.forEach((dropdown, index) => {
            if (!dropdown) return;
            const isActive = index === activeMenuIndex && dropdown.classList.contains('active');
            dropdown.setAttribute('aria-hidden', String(!isActive));
            dropdown.querySelectorAll('.dropdown-item').forEach((item, itemIndex) => {
                item.setAttribute('role', 'menuitem');
                item.setAttribute('tabindex', '-1');
                item.setAttribute('aria-selected', String(isActive && itemIndex === activeDropdownIndex));
            });
        });
    }
    function updateTableAccessibility(rows, activeIndex) {
        rows.forEach((row, index) => {
            if (!row) return;
            row.setAttribute('aria-selected', String(index === activeIndex));
            row.setAttribute('tabindex', index === activeIndex ? '0' : '-1');
        });
    }
    function setPopupAccessibility(popup, isActive) {
        if (!popup) return;
        popup.setAttribute('aria-hidden', String(!isActive));
    }
    function applyTerminalAccessibility({
        terminalContainer,
        menuBar,
        menuElements,
        dropdownElements,
        popupElements,
        clientRows,
        productRows,
        posInputs,
        btnAddPosItem,
        btnToggleFullscreen
    }) {
        if (terminalContainer) {
            terminalContainer.setAttribute('role', 'application');
            terminalContainer.setAttribute('aria-label', 'Terminal interativo MeLinux 7.0 ERP');
        }
        if (menuBar) {
            menuBar.setAttribute('role', 'menubar');
        }
        menuElements.forEach((menu) => {
            if (!menu) return;
            menu.setAttribute('role', 'menuitem');
            menu.setAttribute('tabindex', '0');
            menu.setAttribute('aria-haspopup', 'true');
        });
        dropdownElements.forEach((dropdown) => {
            if (!dropdown) return;
            dropdown.setAttribute('role', 'menu');
            dropdown.setAttribute('aria-hidden', 'true');
            dropdown.querySelectorAll('.dropdown-item').forEach((item) => {
                item.setAttribute('role', 'menuitem');
                item.setAttribute('tabindex', '-1');
            });
        });
        popupElements.forEach((popup) => {
            if (!popup) return;
            popup.setAttribute('role', 'dialog');
            popup.setAttribute('aria-modal', 'true');
            popup.setAttribute('aria-hidden', 'true');
            popup.setAttribute('tabindex', '-1');
        });
        clientRows.forEach((row) => {
            if (!row) return;
            row.setAttribute('role', 'row');
            row.setAttribute('tabindex', '-1');
        });
        productRows.forEach((row) => {
            if (!row) return;
            row.setAttribute('role', 'row');
            row.setAttribute('tabindex', '-1');
        });
        if (posInputs?.code) {
            posInputs.code.setAttribute('aria-label', 'Código do produto');
        }
        if (posInputs?.qty) {
            posInputs.qty.setAttribute('aria-label', 'Quantidade');
        }
        if (btnAddPosItem) {
            btnAddPosItem.setAttribute('role', 'button');
            btnAddPosItem.setAttribute('tabindex', '0');
            btnAddPosItem.setAttribute('aria-label', 'Adicionar item ao cupom');
        }
        if (btnToggleFullscreen) {
            btnToggleFullscreen.setAttribute('aria-label', 'Alternar tela cheia do terminal');
        }
    }
    function focusFirstFocusable(container) {
        const focusables = getFocusableElements(container);
        if (focusables.length > 0) {
            focusables[0].focus();
            return focusables[0];
        }
        if (container && typeof container.focus === 'function') {
            container.focus();
        }
        return container;
    }
    window.MeLinuxTerminalA11y = {
        announce,
        applyTerminalAccessibility,
        focusFirstFocusable,
        formatCurrencyBRL,
        formatTerminalClock,
        getFocusableElements,
        renderClientDetailsHtml,
        renderPosInvoiceHtml,
        setComponentValue,
        setPopupAccessibility,
        updateDropdownAccessibility,
        updateMenuAccessibility,
        updateTableAccessibility
    };
})(window);
