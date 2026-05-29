(function (window) {
    const MENU_ITEMS = [
        { id: 'cadastro', label: 'Cadastro', shortcut: 'C' },
        { id: 'compra', label: 'Compra', shortcut: 'M' },
        { id: 'venda', label: 'Venda', shortcut: 'V' },
        { id: 'servico', label: 'Serviço', shortcut: 'S' },
        { id: 'financa', label: 'Finança', shortcut: 'F' },
        { id: 'gerencia', label: 'Gerência', shortcut: 'G' },
        { id: 'contabil', label: 'Contábil', shortcut: 'O' },
        { id: 'sair', label: 'Sair', shortcut: 'R' }
    ];
    const clientDatabase = {
        1: {
            razao: 'SOLEMAR ARMAZEM E TRANSPORTE LTDA',
            cnpj: '56.805.817/0001-91',
            ie: '084.332-90',
            endereco: 'ROD. GOVERNADOR JOSE HENRIQUE SETTE n.7440',
            bairro: 'PORTO DE CARIACICA',
            cidade: 'CARIACICA-ES',
            regime: 'Simples Nacional (5,03%)',
            contato: '(27) 99223-0428 / (27) 99226-1381'
        },
        2: {
            razao: 'ROBERTO DIAS DISTRIBUIDORA DE PEÇAS',
            cnpj: '23.491.503/0001-22',
            ie: '099.112-45',
            endereco: 'AV. NORTE SUL, 1500',
            bairro: 'LARANJEIRAS',
            cidade: 'SERRA-ES',
            regime: 'Regime Normal (Lucro Presumido)',
            contato: '(27) 99888-1234 / (27) 3328-9900'
        },
        3: {
            razao: 'LOJA VERDE & CO COMERCIO LTDA',
            cnpj: '12.345.678/0001-90',
            ie: '110.456-78',
            endereco: 'RUA AUGUSTA, 420',
            bairro: 'CONSOLACAO',
            cidade: 'SAO PAULO-SP',
            regime: 'Simples Nacional (4,5%)',
            contato: '(11) 98765-4321 / (11) 3214-5566'
        },
        4: {
            razao: 'RICARDO SANTOS LOGISTICA E TRANSPORTES',
            cnpj: '44.555.666/0001-88',
            ie: '075.889-12',
            endereco: 'RODOVIA BR-262 KM 10',
            bairro: 'AREINHA',
            cidade: 'VIANA-ES',
            regime: 'Lucro Real (Tratamento Diferenciado)',
            contato: '(27) 99111-9988 / (27) 3255-1122'
        }
    };
    const productDatabase = {
        '001': { desc: 'PARAFUSO SEXTAVADO 5/16 X 1', price: 45.20, unit: 'CENTO' },
        '002': { desc: 'PORCA SEXTAVADA ZINCADA 5/16', price: 18.50, unit: 'CENTO' },
        '003': { desc: 'ARRUELA LISA LIGA LEVE 5/16', price: 12.00, unit: 'CENTO' },
        '004': { desc: 'CABO DE AÇO GALVANIZADO 1/8', price: 4.80, unit: 'METRO' },
        '005': { desc: 'OLEO LUBRIFICANTE WD-40 300ML', price: 29.90, unit: 'UNID' }
    };
    window.MeLinuxTerminalData = {
        MENU_ITEMS,
        menuIds: MENU_ITEMS.map((item) => item.id),
        clientDatabase,
        productDatabase
    };
})(window);
