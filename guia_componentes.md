# Guia Passo a Passo: Desenvolvimento de Novas Telas no MeLinux 7.0

Este guia orienta o desenvolvimento e a integração de novas telas (popups ou janelas do tipo TUI) no emulador de terminal do MeLinux 7.0, aproveitando a estrutura de componentes reutilizáveis baseados em Web Components puros (Light DOM).

---

## Visão Geral da Arquitetura

O sistema é dividido em camadas modulares:
- **`js/tui-components.js`**: Loader unificado que injeta de forma ordenada todas as dependências, componentes e a lógica de teclado da TUI do terminal.
- **`js/landing-components.js`**: Loader unificado que injeta de forma ordenada todas as dependências, componentes e a lógica da Landing Page principal.
- **`js/components/tui-*.js`**: Define os Web Components de controle e inputs (`tui-window.js`, `tui-info-popup.js`, `tui-input.js`).
- **`js/components/tui-view-*.js`**: Contém o markup e estrutura das visualizações principais (`tui-view-login.js` e `tui-view-workspace.js`). É aqui que os popups e janelas estão estruturados.
- **`pages/terminal.html`**: A casca HTML simples que carrega os scripts e invoca os componentes principais das telas.
- **`js/terminal.js`**: Controla o estado de navegação ativa (Login, Workspace, Dropdown Menu, Popup) e roteia todos os eventos do teclado físico.
- **`js/terminal-data.js`**: Centraliza os bancos de dados mockados de clientes, produtos e configurações de menus.
- **`js/terminal-a11y.js`**: Fornece renderizadores comuns e acessibilidade ARIA.

---

## Fluxo de Interação de uma Tela

Quando o usuário navega pelo terminal, o ciclo de vida de ativação de uma tela segue o fluxo abaixo:

1. **Ação no Dropdown**: Usuário pressiona `[ENTER]` em um item do menu dropdown.
2. **Exibição do Popup**: O JavaScript chama `showPopup(id)`, que altera a visibilidade do elemento e muda o estado global (`currentState`) para `STATE.POPUP`.
3. **Inicialização da Lógica**: Uma função de inicialização (ex: `initNovaTela()`) é executada para limpar os campos e definir o foco inicial.
4. **Captura do Teclado**: As teclas são interceptadas e roteadas pela função `handlePopupKeys(e)` para o manipulador correspondente à tela ativa.
5. **Fechamento**: Pressionar `[ESC]` ou clicar no botão fechar dispara o fechamento do popup e retorna o estado para `STATE.WORKSPACE`.

---

## Tutorial de Implementação (Passo a Passo)

### Passo 1: Adicionar a Marcação HTML da Tela
Abra o arquivo `js/components/tui-view-workspace.js`, localize a classe `TUIViewWorkspace` e adicione a declaração da tela no final do template HTML retornado em `this.innerHTML` (dentro de `#system-workspace`), junto com os outros popups já existentes.

Use a tag `<tui-window>` para janelas que contêm tabelas ou formulários interativos.

```html
<!-- Exemplo de nova janela dentro do workspace do TUIViewWorkspace -->
<tui-window id="popup-novo-modulo" title="CONTROLE DE TRANSPORTES" footer="[TAB] Mudar Campo | [ENTER] Confirmar | [ESC] Fechar">
    <div style="padding: 10px;">
        <p style="color: #ffff00; margin-bottom: 12px;">CADASTRO DE VIAGEM E CARGA</p>
        
        <div class="login-form-group" style="margin-bottom: 8px;">
            <label for="input-placa">Placa do Veículo:</label>
            <tui-input id="input-placa" maxlength="8" width="120px" autofocus></tui-input>
        </div>
        
        <div class="login-form-group">
            <label for="input-motorista">Nome Motorista...:</label>
            <tui-input id="input-motorista" maxlength="30" width="250px"></tui-input>
        </div>
    </div>
</tui-window>
```

---

### Passo 2: Registrar no Dropdown Menu correspondente
Para permitir que o usuário abra essa janela utilizando a barra de menus do terminal, adicione uma opção contendo a ação desejada no atributo `data-action` dentro do respectivo menu dropdown no template de `TUIViewWorkspace` (em `js/components/tui-view-workspace.js`):

```html
<!-- Exemplo inserido em dropdown-servico ou dropdown-gerencia -->
<div class="dropdown-item" data-action="open-novo-modulo">&gt; Controle de Transportes</div>
```

---

### Passo 3: Adicionar a Ação de Abertura no JavaScript
Abra o arquivo `js/terminal.js` e adicione o mapeamento na função `triggerDropdownAction`:

```javascript
// Localize a função triggerDropdownAction(action)
function triggerDropdownAction(action) {
    closeDropdownMenu();

    if (action === 'action-logout') {
        // ...
    }
    // Adicione a verificação para sua nova ação:
    else if (action === 'open-novo-modulo') {
        showPopup('popup-novo-modulo');
        initNovoModulo(); // Inicializador da nossa tela
    }
}
```

---

### Passo 4: Criar as Variáveis e a Função de Inicialização
No início do escopo do `DOMContentLoaded` em `js/terminal.js`, obtenha a referência da tela e dos inputs declarados no HTML (que já estarão renderizados de forma síncrona pelo Web Component). Crie também a função para limpar os campos e transferir o foco.

```javascript
// 1. Defina a referência dos elementos no topo do script (dentro do DOMContentLoaded)
const popupNovoModulo = document.getElementById('popup-novo-modulo');
const inputPlaca = document.getElementById('input-placa');
const inputMotorista = document.getElementById('input-motorista');

// 2. Crie a função de inicialização
function initNovoModulo() {
    // Reseta os valores nos inputs customizados usando utilitário de a11y ou atribuição direta
    window.MeLinuxTerminalA11y.setComponentValue(inputPlaca, '');
    window.MeLinuxTerminalA11y.setComponentValue(inputMotorista, '');
    
    // Força o foco no primeiro campo
    setTimeout(() => {
        inputPlaca.focus();
    }, 100);
}
```

---

### Passo 5: Gerenciar a Navegação por Teclado na Janela
Para que o usuário utilize a tela 100% pelo teclado (padrão TUI), configure a interceptação de teclas:

1. **Vincular o tratamento na lista de popups ativos:**
   Modifique `handlePopupKeys(e)` para capturar o seu popup:
   ```javascript
   function handlePopupKeys(e) {
       if (e.key === 'Escape') {
           closeActivePopup();
           return;
       }

       // Roteia de acordo com a janela ativa
       if (activePopupId === 'popup-clients') {
           handleClientPopupKeys(e);
       } 
       else if (activePopupId === 'popup-novo-modulo') {
           handleNovoModuloKeys(e); // Direciona para o controlador da sua tela
       }
       // ...
   }
   ```

2. **Implementar a função de gerenciamento de teclas do módulo:**
   ```javascript
   function handleNovoModuloKeys(e) {
       // Alternar campos com a tecla Tab
       if (e.key === 'Tab') {
           e.preventDefault();
           
           // Compara o elemento ativo com o input interno nativo
           if (document.activeElement === inputPlaca.querySelector('input')) {
               inputMotorista.focus();
           } else {
               inputPlaca.focus();
           }
       }
       
       // Confirmar dados com Enter
       else if (e.key === 'Enter') {
           e.preventDefault();
           
           const placaVal = inputPlaca.value.trim();
           const motoristaVal = inputMotorista.value.trim();
           
           if (placaVal === "" || motoristaVal === "") {
               showNotificationAlert("CAMPOS EM BRANCO", "Por favor, digite todos os dados da viagem antes de salvar.");
               // Redireciona o foco ao fechar o aviso
               setTimeout(() => {
                   showPopup('popup-novo-modulo');
                   inputPlaca.focus();
               }, 1200);
           } else {
               // Executa a lógica de salvar
               showNotificationAlert("VIAGEM SALVA", `Veículo ${placaVal} liberado sob comando de ${motoristaVal}.`);
           }
       }
   }
   ```

---

## Manipulando o Componente `<tui-input>`

Como os inputs customizados encapsulam elementos nativos, algumas regras de manipulação devem ser seguidas para facilitar a integração:

* **Leitura/Escrita de valores:**
  Use `.value` diretamente no seletor do componente. O componente sincroniza o valor com a tag interna e atualiza a posição do bloco de cursor automaticamente:
  ```javascript
  inputPlaca.value = "ABC-1234"; // Funciona nativamente
  console.log(inputPlaca.value); // Retorna "ABC-1234"
  ```
* **Focagem:**
  Use `.focus()` diretamente no componente (ex: `inputPlaca.focus()`). A função é repassada internamente para o elemento `<input>` nativo.
* **Captura de eventos em tempo de execução:**
  Se precisar monitorar em tempo real (como atualizar textos secundários enquanto digita), escute o evento `'input'`:
  ```javascript
  inputPlaca.addEventListener('input', (e) => {
      console.log("Texto atual:", e.target.value);
  });
  ```
