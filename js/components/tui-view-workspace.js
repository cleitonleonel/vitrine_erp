class TUIViewWorkspace extends HTMLElement {
    connectedCallback() {
        this.className = "terminal-view";
        this.id = "view-system";
        this.innerHTML = `

            <div class="terminal-header" id="system-header">
                <span class="header-system-name">MeLinux 7.0</span>
                <span class="header-company-name">OTMA SOLUCOES LTDA</span>
                <span class="header-base-name">OTMA</span>
            </div>

            <div class="terminal-menu-bar" id="system-menu-bar">
                <div class="menu-item" data-menu="cadastro" id="menu-cadastro"><u>C</u>adastro</div>
                <div class="menu-item" data-menu="compra" id="menu-compra">Co<u>m</u>pra</div>
                <div class="menu-item" data-menu="venda" id="menu-venda"><u>V</u>enda</div>
                <div class="menu-item" data-menu="servico" id="menu-servico"><u>S</u>erviço</div>
                <div class="menu-item" data-menu="financa" id="menu-financa"><u>F</u>inança</div>
                <div class="menu-item" data-menu="gerencia" id="menu-gerencia"><u>G</u>erência</div>
                <div class="menu-item" data-menu="contabil" id="menu-contabil">C<u>o</u>ntábil</div>
                <div class="menu-item" data-menu="sair" id="menu-sair">Sai<u>r</u></div>
            </div>

            <div class="terminal-body" id="system-workspace">

                <div class="terminal-watermark-center">HOMOLOGACAO</div>
                <div class="terminal-update-text">
                    Atualização<br>20/05/2026-10:36:52
                </div>

                <div class="workspace-default-info">
                    <h2 style="font-size: 1.2rem; color: #ffff00; margin-bottom: 10px;">BEM-VINDO AO MELINUX ERP</h2>
                    <p style="margin-bottom: 6px;">Operador ativo: <span id="operator-name" style="color: #00ff00;">HELDER</span></p>
                    <p style="margin-bottom: 14px;">Utilize as teclas direcionais <span style="color: #00ffff;">[←] [→]</span> para selecionar os menus.</p>
                    <p style="margin-bottom: 14px;">Pressione <span style="color: #00ffff;">[ENTER]</span> ou <span style="color: #00ffff;">[↓]</span> para abrir as opções.</p>
                    <p style="margin-bottom: 14px;">Use <span style="color: #00ffff;">[ESC]</span> para retornar ou fechar janelas.</p>
                    <div class="system-summary-box">
                        <div class="summary-title">RESUMO DE VENDAS DIÁRIAS (SIMULAÇÃO)</div>
                        <div class="summary-row"><span>Total Faturado:</span> <span style="color: #00ff00;">R$ 14.850,20</span></div>
                        <div class="summary-row"><span>Notas Emitidas:</span> <span style="color: #00ff00;">34 NFC-e</span></div>
                        <div class="summary-row"><span>Produtos Ativos:</span> <span style="color: #00ff00;">1.240 Itens</span></div>
                    </div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-cadastro" style="left: 10px;">
                    <div class="dropdown-item" data-action="open-clients">&gt; Empresas e Pessoas</div>
                    <div class="dropdown-item" data-action="not-implemented">  Grupos de Produtos  &gt;</div>
                    <div class="dropdown-item" data-action="open-products">  Produtos e Serviços &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Vínculos de Produtos &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Tabelas Auxiliares   &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Inform. Nutricionais</div>
                    <div class="dropdown-item" data-action="not-implemented">  Agenda Telefônica</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-compra" style="left: 80px;">
                    <div class="dropdown-item" data-action="not-implemented">&gt; Pedidos de Compras</div>
                    <div class="dropdown-item" data-action="not-implemented">  Entrada de Notas XML</div>
                    <div class="dropdown-item" data-action="not-implemented">  Fornecedores Cadastrados</div>
                    <div class="dropdown-item" data-action="not-implemented">  Relatórios Fiscais</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-venda" style="left: 140px;">
                    <div class="dropdown-item" data-action="open-pos">&gt; Vendas de Balcão (PDV)</div>
                    <div class="dropdown-item" data-action="not-implemented">  Manutenção de Preços &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Lista Notas Emitidas</div>
                    <div class="dropdown-item" data-action="not-implemented">  Pedidos de Clientes  &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Faturamento          &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Supervisão de Vendas &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Frente de Caixa NFC-e</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-servico" style="left: 200px;">
                    <div class="dropdown-item" data-action="not-implemented">&gt; Ordem de Serviço</div>
                    <div class="dropdown-item" data-action="not-implemented">  Cadastro de Técnicos</div>
                    <div class="dropdown-item" data-action="not-implemented">  Faturamento de OS</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-financa" style="left: 270px;">
                    <div class="dropdown-item" data-action="not-implemented">&gt; Contas a Pagar</div>
                    <div class="dropdown-item" data-action="not-implemented">  Contas a Receber</div>
                    <div class="dropdown-item" data-action="not-implemented">  Fluxo de Caixa Diário</div>
                    <div class="dropdown-item" data-action="not-implemented">  Conciliação Bancária</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-gerencia" style="left: 330px;">
                    <div class="dropdown-item" data-action="open-about-company">&gt; Empresas do Grupo</div>
                    <div class="dropdown-item" data-action="not-implemented">  Contrato c/Terceiros</div>
                    <div class="dropdown-item" data-action="not-implemented">  Variáveis/Configurações</div>
                    <div class="dropdown-item" data-action="not-implemented">  Cadastros Gerenciais &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Análises Gerenciais  &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Lista de Documentos</div>
                    <div class="dropdown-item" data-action="not-implemented">  Histórico de Produtos</div>
                    <div class="dropdown-item" data-action="not-implemented">  Nota de Simples Remessa</div>
                    <div class="dropdown-item" data-action="not-implemented">  Emissão de Nota Avulsa</div>
                    <div class="dropdown-item" data-action="not-implemented">  Digitação de Balanço</div>
                    <div class="dropdown-item" data-action="not-implemented">  Checar Histórico Item</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-contabil" style="left: 400px;">
                    <div class="dropdown-item" data-action="not-implemented">&gt; Configurações       &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Arquivos Contabilidade &gt;</div>
                    <div class="dropdown-item" data-action="not-implemented">  Plano Contas Contábil</div>
                    <div class="dropdown-item" data-action="not-implemented">  Livro Prod/Estoque</div>
                    <div class="dropdown-item" data-action="not-implemented">  Inventário Fiscal</div>
                    <div class="dropdown-item" data-action="not-implemented">  Gerar Sintegra</div>
                    <div class="dropdown-item" data-action="not-implemented">  Gerar Sped fiscal</div>
                    <div class="dropdown-item" data-action="not-implemented">  EFD Contribuições</div>
                    <div class="dropdown-item" data-action="not-implemented">  Análise Tributária</div>
                    <div class="dropdown-item" data-action="not-implemented">  Checar Histórico Item</div>
                </div>

                <div class="terminal-dropdown-menu" id="dropdown-sair" style="left: 470px;">
                    <div class="dropdown-item" data-action="action-logout">&gt; Sair do Sistema</div>
                    <div class="dropdown-item" data-action="open-about-project">  Termos de Uso</div>
                    <div class="dropdown-item" data-action="not-implemented">  Atualizar o Melinux</div>
                    <div class="dropdown-item" data-action="not-implemented">  Baixar Deb/Credito</div>
                    <div class="dropdown-item" data-action="not-implemented">  Manipular Arquivos</div>
                    <div class="dropdown-item" data-action="not-implemented">  Funções Especiais</div>
                    <div class="dropdown-item" data-action="not-implemented">  Descompactar Backup</div>
                    <div class="dropdown-item" data-action="not-implemented">  Soma Xmls Tmp</div>
                    <div class="dropdown-item" data-action="not-implemented">  Paleta de Cores</div>
                    <div class="dropdown-item" data-action="not-implemented">  Desligar o Servidor</div>
                </div>

                <tui-info-popup id="popup-about-company" title="BASE PARA SIMULACOES E TESTES" banner="Aperte [ESC] para fechar a tela.">
                    <p>Razão: SOLEMAR ARMAZEM E TRANSPORTE LTDA</p>
                    <p>Cnpj.: 56.805.817/0001-91  Insc.Est: 084.332-90</p>
                    <p>End..: ROD. GOVERNADOR JOSE HENRIQUE SETTE n.7440</p>
                    <p>Bairro: PORTO DE CARIACICA  Cidade..: CARIACICA-ES</p>
                    <p>Regim.: Simples Nacional 5,03% * Cert.Dig: 19/04/27</p>
                    <p>Suport: (27)99223-0428 | contato@otmasolucoes.com.br</p>
                </tui-info-popup>

                <tui-info-popup id="popup-about-project" title="SOBRE O PROJETO DE EXTENSAO" banner="Aperte [ESC] para fechar a tela." style="max-width: 480px; width: 80%;">
                    <p style="color: #ffff00; text-align: center; margin-bottom: 6px;">PARCERIA: ADS FAESA x OTMA SOLUCOES</p>
                    <p>Esta interface interativa simula fielmente a navegação do sistema</p>
                    <p>MeLinux 7.0 ERP, desenvolvido em C/C++ para execução em terminal</p>
                    <p>texto Linux. Foco absoluto em velocidade de faturamento, vendas</p>
                    <p>de balcão de peças e distribuição logística industrial.</p>
                    <p style="margin-top: 6px;">Desenvolvedor Acadêmico: Cleiton - Turma 2026</p>
                    <p>Tecnologias: HTML5, CSS3, JavaScript puro em modo texto puro.</p>
                </tui-info-popup>

                <tui-window id="popup-clients" title="CADASTRO DE CLIENTES" footer="Setas [↑]/[↓] para selecionar | [ENTER] ver detalhes | [ESC] Fechar">
                    <div class="table-container">
                        <table class="retro-table" id="table-clients">
                            <thead>
                                <tr>
                                    <th style="width: 10%">CÓD.</th>
                                    <th style="width: 50%">NOME / RAZÃO SOCIAL</th>
                                    <th style="width: 20%">CNPJ/CPF</th>
                                    <th style="width: 20%">TELEFONE</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="table-row active" data-id="1">
                                    <td>001</td>
                                    <td>SOLEMAR ARMAZEM E TRANSPORTE LTDA</td>
                                    <td>56.805.817/0001-91</td>
                                    <td>(27) 99223-0428</td>
                                </tr>
                                <tr class="table-row" data-id="2">
                                    <td>002</td>
                                    <td>ROBERTO DIAS DISTRIBUIDORA</td>
                                    <td>23.491.503/0001-22</td>
                                    <td>(27) 99888-1234</td>
                                </tr>
                                <tr class="table-row" data-id="3">
                                    <td>003</td>
                                    <td>LOJA VERDE & CO LTDA</td>
                                    <td>12.345.678/0001-90</td>
                                    <td>(11) 98765-4321</td>
                                </tr>
                                <tr class="table-row" data-id="4">
                                    <td>004</td>
                                    <td>RICARDO SANTOS LOGISTICA</td>
                                    <td>44.555.666/0001-88</td>
                                    <td>(27) 99111-9988</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="client-detail-pane" id="client-detail-pane">
                        <div class="detail-title">DETALHES DO CLIENTE SELECIONADO</div>
                        <div class="detail-content" id="client-detail-content">
                            Selecione um cliente acima usando as setas [↑] [↓] e veja os dados.
                        </div>
                    </div>
                </tui-window>

                <tui-window id="popup-products" title="PRODUTOS E SERVIÇOS EM ESTOQUE" footer="[ESC] Fechar Lista">
                    <div class="table-container" style="height: 180px;">
                        <table class="retro-table" id="table-products">
                            <thead>
                                <tr>
                                    <th style="width: 15%">CÓDIGO</th>
                                    <th style="width: 50%">DESCRIÇÃO</th>
                                    <th style="width: 15%">UNID</th>
                                    <th style="width: 20%">PREÇO UNIT.</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="table-row active" data-id="001">
                                    <td>001</td>
                                    <td>PARAFUSO SEXTAVADO 5/16 X 1</td>
                                    <td>CENTO</td>
                                    <td>R$ 45,20</td>
                                </tr>
                                <tr class="table-row" data-id="002">
                                    <td>002</td>
                                    <td>PORCA SEXTAVADA ZINCADA 5/16</td>
                                    <td>CENTO</td>
                                    <td>R$ 18,50</td>
                                </tr>
                                <tr class="table-row" data-id="003">
                                    <td>003</td>
                                    <td>ARRUELA LISA LIGA LEVE 5/16</td>
                                    <td>CENTO</td>
                                    <td>R$ 12,00</td>
                                </tr>
                                <tr class="table-row" data-id="004">
                                    <td>004</td>
                                    <td>CABO DE AÇO GALVANIZADO 1/8</td>
                                    <td>METRO</td>
                                    <td>R$ 4,80</td>
                                </tr>
                                <tr class="table-row" data-id="005">
                                    <td>005</td>
                                    <td>OLEO LUBRIFICANTE WD-40 300ML</td>
                                    <td>UNID</td>
                                    <td>R$ 29,90</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="product-info-pane">
                        <p>Use as setas <span style="color: #00ffff;">[↑]/[↓]</span> para verificar a lista de estoque físico.</p>
                        <p>Todos os preços exibidos estão integrados à tabela de faturamento de balcão.</p>
                    </div>
                </tui-window>

                <tui-window id="popup-pos" title="FRENTE DE CAIXA - VENDAS DE BALCÃO (INTERATIVO)" footer="[F2] Limpar | [F10] Finalizar Cupom | [ESC] Fechar" style="width: 96%; height: 92%;">
                    <div class="pos-layout">

                        <div class="pos-input-section">
                            <div class="pos-input-row">
                                <div class="pos-field">
                                    <label for="pos-item-code">CÓD. PRODUTO (001 a 005):</label>
                                    <tui-input id="pos-item-code" width="80px" maxlength="3"></tui-input>
                                </div>
                                <div class="pos-field">
                                    <label for="pos-item-qty">QTD:</label>
                                    <tui-input id="pos-item-qty" width="60px" value="1" maxlength="4"></tui-input>
                                </div>
                                <div class="pos-field" style="flex-grow: 1;">
                                    <label>DESCRIÇÃO PRODUTO:</label>
                                    <div class="pos-read-only-text" id="pos-product-desc">DIGITE O CÓDIGO DO ITEM</div>
                                </div>
                            </div>
                            <div class="pos-input-row" style="margin-top: 10px;">
                                <div class="pos-field">
                                    <label>VALOR UNITÁRIO:</label>
                                    <div class="pos-read-only-text" style="width: 120px; text-align: right;" id="pos-product-price">R$ 0,00</div>
                                </div>
                                <div class="pos-field" style="margin-left: 20px;">
                                    <span class="pos-button-press" id="btn-add-pos-item">Pressione [ENTER] para lançar o item</span>
                                </div>
                            </div>
                        </div>

                        <div class="pos-invoice-section">
                            <div class="invoice-header-row">
                                <span style="width: 10%">ITEM</span>
                                <span style="width: 15%">CÓDIGO</span>
                                <span style="width: 45%">DESCRIÇÃO</span>
                                <span style="width: 10%; text-align: right;">QTD</span>
                                <span style="width: 10%; text-align: right;">V.UNIT</span>
                                <span style="width: 10%; text-align: right;">TOTAL</span>
                            </div>
                            <div class="invoice-items-list" id="pos-invoice-items">

                                <div class="invoice-empty-msg">CAIXA LIVRE - AGUARDANDO PRODUTOS</div>
                            </div>
                        </div>

                        <div class="pos-footer-section">
                            <div class="pos-totals-box">
                                <div class="totals-row">
                                    <span>SUBTOTAL:</span>
                                    <span id="pos-subtotal">R$ 0,00</span>
                                </div>
                                <div class="totals-row big">
                                    <span>VALOR A PAGAR:</span>
                                    <span id="pos-total-payable" style="color: #ffff00;">R$ 0,00</span>
                                </div>
                            </div>
                            <div class="pos-instructions">
                                <p style="color: #00ff00; font-weight: bold; margin-bottom: 4px;">Dica: Utilize códigos de 001 a 005 para simular vendas.</p>
                                <p>F2: Limpa Venda | F10: Grava e Emite Nota | ESC: Abandona Venda</p>
                            </div>
                        </div>
                    </div>
                </tui-window>

                <tui-info-popup id="popup-notification" title="AVISO DO SISTEMA" banner="Pressione [ENTER] ou [ESC] para fechar." style="z-index: 100; max-width: 380px;">
                    <p id="notification-message">Módulo em desenvolvimento para esta versão de homologação.</p>
                </tui-info-popup>
            </div>

            <div class="terminal-footer" id="system-footer">
                <span id="footer-operator-name">HELDER</span>
                <span>Sistema Operacional Linux</span>
                <span id="system-clock">27/05/26 10:36:52</span>
            </div>
        `;
    }
}
customElements.define('tui-view-workspace', TUIViewWorkspace);
