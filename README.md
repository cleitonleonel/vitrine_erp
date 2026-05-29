# MeLinux 7.0 ERP - Vitrine Comercial e Emulador de Terminal

Este projeto é uma **vitrine tecnológica e simulador de terminal** do **MeLinux 7.0 ERP** (um sistema leve desenvolvido pela *OTMA Soluções* voltado para o comércio e logística industrial). O projeto faz parte do programa de Extensão Universitária do Curso de Análise e Desenvolvimento de Sistemas (ADS) da **FAESA**.

A aplicação combina uma landing page comercial com uma simulação interativa de terminal (TUI - Text User Interface) operada por teclado, proporcionando uma experiência real de uso do ERP.

---

## 🚀 Funcionalidades Principais

* **Landing Page Comercial**: Interface moderna para apresentação dos benefícios do ERP, carrossel de capturas de tela interativo com efeito 3D parallax, formulário de contato integrado e FAQ sanando as principais dúvidas fiscais e de infraestrutura.
* **Emulador TUI Retro**: Simulação baseada em terminal real com filtros visuais CRT (scanlines, screen flicker e glass curvature).
* **Navegação 100% via Teclado**: O terminal interativo pode ser operado inteiramente através de atalhos de teclado físico (`Setas direcionais`, `Tab`, `Enter` e `ESC`).
* **Módulos Simulados**:
  * Tela de controle de acesso (Login).
  * Painel principal (Workspace) com menu de navegação suspenso.
  * Cadastro de clientes (visualização e navegação por tabela).
  * Consulta rápida de itens em estoque.
  * Frente de Caixa / Vendas de Balcão (PDV interativo com lançamento de itens e cálculo em tempo real).

---

## 📁 Estrutura de Pastas

O projeto frontend está organizado de forma limpa e modularizada:

```text
vitrine_erp/
├── index.html                  # Página inicial comercial (Landing Page)
├── README.md                   # Documentação principal do projeto
├── guia_componentes.md         # Guia técnico para desenvolvedores
├── css/                        # Estilos e arquivos de design
│   ├── style.css               # Ponto de entrada de estilos (Imports)
│   ├── variables.css           # Variáveis CSS e Design System
│   ├── base.css                # Estilos globais e resets
│   ├── navbar.css              # Estilos de menu e troca de tema
│   ├── hero.css                # Estilos da seção Hero principal
│   ├── sections.css            # Demais seções (Sobre, Benefícios, FAQ, FAQ, etc.)
│   ├── responsive.css          # Regras de responsividade de tela
│   ├── terminal.css            # Estilos e efeitos CRT da TUI do terminal
│   └── terminal-tui.css        # Componentes visuais secundários do terminal
├── js/                         # Lógica e scripts JavaScript
│   ├── script.js               # Animações, inicialização global e scroll reveals
│   ├── landing-components.js   # Script de carregamento unificado dos componentes da landing page
│   ├── tui-components.js       # Script de carregamento unificado dos componentes do terminal
│   ├── terminal-data.js        # Base de dados mockada e listagens fixas da TUI
│   ├── terminal-a11y.js        # Utilitários de acessibilidade ARIA e clocks
│   ├── terminal.js             # Máquina de estados e roteamento de teclado do emulador
│   └── components/             # Custom Elements (Web Components) modulares
│       ├── loader.js           # Preloader da landing page
│       ├── navbar.js           # Barra de navegação e atalho de tema
│       ├── hero.js             # Seção de introdução e terminal mockup
│       ├── sobre.js            # Descrição do sistema
│       ├── funcionalidades.js  # Seção de recursos principais
│       ├── beneficios.js       # Indicadores e barras de progresso
│       ├── demonstracao.js     # Carrossel com janelas de terminal
│       ├── depoimentos.js      # Bloco de depoimentos de clientes
│       ├── faq.js              # Accordion de perguntas e respostas
│       ├── contato.js          # Formulário de captação
│       ├── footer.js           # Rodapé
│       ├── whatsapp.js         # Widget flutuante do WhatsApp
│       ├── tui-window.js       # Janelas TUI com borda dupla do terminal
│       ├── tui-info-popup.js   # Janelas de aviso/alertas da TUI
│       ├── tui-input.js        # Campo de entrada de texto com cursor retro
│       ├── tui-view-login.js   # Tela de login da simulação do terminal
│       └── tui-view-workspace.js # Área de trabalho principal do terminal
└── pages/                      # Páginas adicionais da aplicação
    └── terminal.html           # Arquivo HTML do simulador interativo (Modular)
```

---

## 🛠️ Tecnologias Utilizadas

* **Estrutura**: HTML5 Semântico
* **Estilização**: CSS3 Vanilla (Design responsivo, variáveis CSS, transições e efeitos retro)
* **Lógica**: JavaScript Puro (ES6)
* **Componentização**: Custom Elements (Web Components nativos) no Light DOM (Compatível com protocolo local `file://`)
* **Ícones**: Lucide Icons (Biblioteca integrada por CDN)

---

## ⚡ Como Executar Localmente

Não há necessidade de instalação de dependências, compiladores ou servidores adicionais. Sendo um projeto estático puramente frontend, basta:

1. Clonar ou baixar esta pasta.
2. Abrir o arquivo `index.html` na raiz do projeto utilizando qualquer navegador moderno.
3. Para acessar o terminal diretamente, abra o link da vitrine ou acesse `pages/terminal.html`.

---

## ⌨️ Atalhos do Simulador de Terminal

Ao acessar a tela do terminal, você pode operá-lo por completo usando os seguintes comandos físicos:

| Tecla / Atalho | Ação Executada |
| :--- | :--- |
| **Setas Direcionais (← →)** | Alternar entre os menus superiores (`Cadastro`, `Compra`, `Venda`, etc.) |
| **Setas Direcionais (↑ ↓)** | Navegar pelos itens do dropdown aberto ou linhas de tabelas |
| **Tab / Shift + Tab** | Alternar entre os campos de entrada (Login e Frente de Caixa) |
| **Enter** | Acessar um menu, confirmar dados ou lançar produtos no PDV |
| **Escape (ESC)** | Fechar janelas abertas, cancelar vendas ou deslogar |
| **Alt + Enter** | Maximizar / Restaurar o terminal para exibição em tela cheia no navegador |

---

## 📚 Desenvolvimento de Novas Telas

Caso precise expandir o sistema com novas janelas retro e inputs do simulador, consulte o guia de referência rápida em [guia_componentes.md](guia_componentes.md) localizado no diretório raiz.
