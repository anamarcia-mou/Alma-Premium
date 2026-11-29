/*
  CONTEÚDO DO SITE ALMA PREMIUM
  ------------------------------------------------------------
  Este é o único arquivo que precisa ser editado para incluir
  encontros, viagens, fotos da galeria e itens da Vitrine.
  Cada bloco entre { } é um item. Para incluir um novo,
  copie um bloco, cole logo abaixo e troque os textos.

  Fotos: coloque o arquivo na pasta assets/fotos/ e escreva o
  nome aqui, por exemplo  foto: "assets/fotos/encontro-faena-01.jpg"
  Deixe foto: "" enquanto não houver imagem.

  Vídeos: cole o link do YouTube ou Vimeo em  video: "https://..."

  No site final (Webflow ou WordPress), estes mesmos campos viram
  formulários de preenchimento para os colaboradores.
*/

window.ALMA = {

  // ---------------- ENCONTROS ----------------
  // situacao: "proximo" (aparece na agenda) ou "realizado" (aparece no arquivo)
  encontros: [
    {
      id: "charutos-grandes-vinhos",
      situacao: "proximo",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "Charutos & Grandes Vinhos",
      tipo: "Grande encontro",
      cidade: "São Paulo",
      local: "[Local]",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Black tie",
      resumo: "Uma noite entre amigos e futuros sócios, com charutos, grandes vinhos e alta gastronomia.",
      cardapio: ["[Entrada]", "[Prato principal]", "[Sobremesa]"],
      bebidas: ["[Vinho ou destilado da noite]", "[Champagne]"],
      charutos: ["[Charuto da noite]"],
      foto: "", video: "", fotos: []
    },
    {
      id: "noite-do-patrocinador-rio",
      situacao: "proximo",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "Noite do patrocinador",
      tipo: "Noite do patrocinador",
      cidade: "Rio de Janeiro",
      local: "[Local]",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Esporte fino",
      resumo: "Uma marca parceira recebe os sócios e apresenta seus produtos em ambiente reservado.",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "", fotos: []
    },
    {
      id: "encontro-dos-socios-recife",
      situacao: "proximo",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "Encontro dos sócios",
      tipo: "Encontro dos sócios",
      cidade: "Recife",
      local: "[Local]",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Esporte fino",
      resumo: "Sócios à mesa, com charutos, bons vinhos e conversa sem pressa.",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "", fotos: []
    },
    {
      id: "encontro-faena",
      situacao: "realizado",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "[Nome do encontro]",
      tipo: "Grande encontro",
      cidade: "São Paulo",
      local: "Faena",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Black tie",
      resumo: "[Duas linhas sobre a noite: quem recebeu, o que foi servido, quem esteve presente.]",
      cardapio: ["[Entrada]", "[Prato principal]", "[Sobremesa]"],
      bebidas: ["[Vinho]", "[Destilado]"],
      charutos: ["[Charuto]"],
      foto: "", video: "",
      fotos: [
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" }
      ]
    },
    {
      id: "encontro-jockey-club",
      situacao: "realizado",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "[Nome do encontro]",
      tipo: "Grande encontro",
      cidade: "São Paulo",
      local: "Jockey Club",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Black tie",
      resumo: "[Duas linhas sobre a noite.]",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "",
      fotos: [
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" }
      ]
    },
    {
      id: "noite-royal-salute",
      situacao: "realizado",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "Noite Royal Salute",
      tipo: "Noite do patrocinador",
      cidade: "São Paulo",
      local: "[Local]",
      anfitriao: { nome: "Royal Salute", site: "https://www.royalsalute.com" },
      traje: "Esporte fino",
      resumo: "[Duas linhas sobre a noite.]",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "",
      fotos: [
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" },
        { foto: "", nome: "[Nome]", cargo: "[Cargo]" }
      ]
    },
    {
      id: "encontro-campinas",
      situacao: "realizado",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "[Nome do encontro]",
      tipo: "Encontro dos sócios",
      cidade: "Campinas",
      local: "[Local]",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Esporte fino",
      resumo: "[Duas linhas sobre a noite.]",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "", fotos: []
    },
    {
      id: "encontro-lisboa",
      situacao: "realizado",
      dia: "[DD]", mes: "[Mês]", ano: "[Ano]",
      titulo: "[Nome do encontro]",
      tipo: "Encontro dos sócios",
      cidade: "Lisboa",
      local: "[Local]",
      anfitriao: { nome: "[Marca anfitriã]", site: "" },
      traje: "Esporte fino",
      resumo: "[Duas linhas sobre a noite.]",
      cardapio: [], bebidas: [], charutos: [],
      foto: "", video: "", fotos: []
    }
  ],

  // ---------------- VIAGENS ----------------
  viagens: [
    { id: "viagem-1", destino: "[Destino]", periodo: "[Mês e ano]", socios: "[Número]",
      resumo: "[Duas ou três linhas sobre o roteiro: vinícolas, restaurantes, charutarias, negócios.]",
      foto: "", video: "", fotos: [] },
    { id: "viagem-2", destino: "[Destino]", periodo: "[Mês e ano]", socios: "[Número]",
      resumo: "[Duas ou três linhas sobre o roteiro.]", foto: "", video: "", fotos: [] },
    { id: "viagem-3", destino: "[Destino]", periodo: "[Mês e ano]", socios: "[Número]",
      resumo: "[Duas ou três linhas sobre o roteiro.]", foto: "", video: "", fotos: [] }
  ],

  // ---------------- GALERIA "QUEM ESTEVE CONOSCO" ----------------
  // destaque: true = aparece na Home
  galeria: [
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]", destaque: true },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]", destaque: true },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]", destaque: true },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" },
    { foto: "", nome: "[Nome do convidado]", cargo: "[Cargo]", encontro: "[Encontro, cidade, ano]" }
  ],

  // ---------------- VITRINE ----------------
  // categoria: "Náutica", "Automóveis", "Imóveis", "Joalheria" ou outra
  // situacao: "disponivel" ou "vendido"
  vitrine: [
    { categoria: "Náutica", titulo: "[Modelo do barco]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "disponivel", destaque: true },
    { categoria: "Automóveis", titulo: "[Modelo do carro]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "disponivel", destaque: true },
    { categoria: "Imóveis", titulo: "[Empreendimento]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "disponivel", destaque: true },
    { categoria: "Joalheria", titulo: "[Peça]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "disponivel", destaque: true },
    { categoria: "Automóveis", titulo: "[Modelo do carro]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "disponivel" },
    { categoria: "Náutica", titulo: "[Modelo do barco]", patrocinador: { nome: "[Patrocinador]", site: "" },
      condicao: "[Condição para sócios]", preco: "Sob consulta", foto: "", situacao: "vendido" }
  ],

  // ---------------- PATROCINADORES ----------------
  // Confirmar com cada marca o endereço oficial do site.
  patrocinadores: [
    { nome: "BMW", site: "https://www.bmw.com.br", setor: "Automóveis" },
    { nome: "BYD", site: "https://www.byd.com.br", setor: "Automóveis" },
    { nome: "Jaguar", site: "https://www.jaguar.com.br", setor: "Automóveis" },
    { nome: "Land Rover", site: "https://www.landrover.com.br", setor: "Automóveis" },
    { nome: "Pernod Ricard", site: "https://www.pernod-ricard.com", setor: "Bebidas" },
    { nome: "Royal Salute", site: "https://www.royalsalute.com", setor: "Bebidas" },
    { nome: "The Glenlivet", site: "https://www.theglenlivet.com", setor: "Bebidas" },
    { nome: "Perrier-Jouët", site: "https://www.perrier-jouet.com", setor: "Bebidas" },
    { nome: "Don Melchor", site: "https://www.donmelchor.com", setor: "Vinhos" }
  ]
};
