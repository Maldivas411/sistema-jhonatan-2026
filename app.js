// ==========================================
// SISTEMA JHONATAN 2026
// Base de dados inicial
// ==========================================
const SUPABASE_URL = "https://pukrnjzkevwdaoujltt.supabase.co";
const SUPABASE_KEY = "sb_publishable_CGCe34VOxYj-7Q3CkpwCQQ_zXaD_ng-";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
let areaEmEdicao = null;
let demandaEmEdicao = null;

let investidores = JSON.parse(
    localStorage.getItem("sistemaJhonatanInvestidores")
) || [];
let demandas = JSON.parse(
    localStorage.getItem("sistemaJhonatanDemandas")
) || [];

const areas = [
    {
        id: 1,
        nome: "Gaivotas 01",
        cidade: "Linhares",
        tamanho: 30000,
        valorM2: 800,
        negociacao: "Venda e Incorporação",
        vocacao: "Residencial e Comercial"
    },
    {
        id: 2,
        nome: "Gaivotas 02",
        cidade: "Linhares",
        tamanho: 35000,
        valorM2: 800,
        negociacao: "Venda",
        vocacao: "Residencial e Comercial"
    },
    {
        id: 3,
        nome: "Canivete",
        cidade: "Linhares",
        tamanho: 200000,
        valorM2: 200,
        negociacao: "Venda",
        vocacao: "Residencial"
    },
    {
        id: 4,
        nome: "Bebedouro 01",
        cidade: "Linhares",
        tamanho: 400000,
        valorM2: 300,
        negociacao: "Venda e Incorporação",
        vocacao: "Comercial e Residencial"
    },
    {
        id: 5,
        nome: "Bebedouro 02",
        cidade: "Linhares",
        tamanho: 31000,
        valorM2: 200,
        negociacao: "Venda",
        vocacao: "Industrial"
    },
    {
        id: 6,
        nome: "Lelo Menelli / BR",
        cidade: "Linhares",
        tamanho: 92000,
        valorM2: 1200,
        negociacao: "Venda",
        vocacao: "Comercial e Residencial"
    },
    {
        id: 7,
        nome: "Três Barras",
        cidade: "Linhares",
        tamanho: null,
        valorM2: null,
        negociacao: "Incorporação",
        vocacao: "Residencial"
    }
];
const areasSalvas = localStorage.getItem("sistemaJhonatanAreas");

if (areasSalvas) {

    const dadosSalvos = JSON.parse(areasSalvas);

    areas.length = 0;

    dadosSalvos.forEach(area => areas.push(area));
}

// Formata números em padrão brasileiro
function numeroBR(numero) {
    if (numero === null) return "A definir";

    return numero.toLocaleString("pt-BR");
}


// Calcula valor estimado da área
function calcularValor(area) {

    if (area.tamanho === null || area.valorM2 === null) {
        return "A definir";
    }

    const valor = area.tamanho * area.valorM2;

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0
    });
}


// Teste inicial
console.log("Sistema Jhonatan 2026 iniciado.");
console.log("Áreas cadastradas:", areas.length);
console.table(areas);
// ==========================================
// TELA DE ÁREAS
// ==========================================

const btnAreas = document.getElementById("btnAreas");
const btnInvestidores = document.getElementById("btnInvestidores");
const btnDemandas = document.getElementById("btnDemandas");
const conteudoPrincipal = document.getElementById("conteudoPrincipal");
const conteudoPainel = conteudoPrincipal.innerHTML;
const totalAreas = document.getElementById("totalAreas");

if (totalAreas) {
    totalAreas.textContent = areas.length;
}
const btnMatch = document.getElementById("btnMatch");
const btnProspeccao = document.getElementById("btnProspeccao");
const btnAgenda = document.getElementById("btnAgenda");
btnAgenda.addEventListener("click", mostrarAgenda);
btnProspeccao.addEventListener("click", mostrarProspeccao);
const btnFollow = document.getElementById("btnFollow");

btnAreas.addEventListener("click", mostrarAreas);
btnInvestidores.addEventListener("click", mostrarInvestidores);
btnDemandas.addEventListener("click", mostrarDemandas);
btnMatch.addEventListener("click", mostrarMatch);
btnFollow.addEventListener("click", mostrarFollowUp);
console.log("Botão Match conectado:", btnMatch);
document.querySelectorAll(".menu button").forEach(botao => {
    botao.addEventListener("click", () => {
        localStorage.setItem("sistemaJhonatanTela", botao.id || "painel");
    });
});
const telaSalva = localStorage.getItem("sistemaJhonatanTela");
const btnPainel = document.getElementById("btnPainel");
if (telaSalva) {
    const botaoSalvo = document.getElementById(telaSalva);

    if (botaoSalvo) {
        botaoSalvo.click();
    }
}

if (btnPainel) {
    btnPainel.addEventListener("click", () => {
    localStorage.setItem("sistemaJhonatanTela", "btnPainel");
    conteudoPrincipal.innerHTML = conteudoPainel;
    const listaInvestidoresDestaque = document.getElementById("listaInvestidoresDestaque");

if (listaInvestidoresDestaque) {
    listaInvestidoresDestaque.innerHTML = investidores
        .filter(investidor =>
            (investidor.temperatura || "").toLowerCase().includes("quente")
        )
        .map(investidor => `
            <div class="investidor">
                <strong>${investidor.nome}</strong>
                <span>${investidor.perfil || "Perfil não informado"} • ${investidor.temperatura || "Sem classificação"}</span>
            </div>
        `)
        .join("");
}

    const totalAreas = document.getElementById("totalAreas");

    if (totalAreas) {
        totalAreas.textContent = areas.length;
    }
    const totalInvestidoresQuentes = document.getElementById("totalInvestidoresQuentes");

if (totalInvestidoresQuentes) {
    totalInvestidoresQuentes.textContent =
        investidores.filter(investidor => investidor.temperatura === "Quente").length;
}

if (listaInvestidoresDestaque) {
    listaInvestidoresDestaque.innerHTML = investidores
    .filter(investidor =>
        (investidor.temperatura || "").toLowerCase().includes("quente")
    )
    .map(investidor => `
        <div class="investidor">
            <strong>
                <span class="bolinha"></span>
                ${investidor.nome}
            </strong>
            <span>
                ${investidor.perfil || "Perfil não informado"} •
                ${investidor.temperatura || "Sem classificação"}
            </span>
        </div>
    `).join("");
}
});
}

function mostrarAreas() {

    // Marca Áreas como item ativo no menu
    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnAreas.classList.add("ativo");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Áreas em Carteira</h1>
                <p>Oportunidades para venda, incorporação e desenvolvimento.</p>
            </div>

           <button class="btn-nova-area" onclick="mostrarFormularioArea()">
    + Nova Área
</button>
        </div>

        <div class="resumo-areas">
            <strong>${areas.length}</strong>
            <span>áreas cadastradas</span>
        </div>

        <section class="lista-areas">

            ${areas.map(area => `
                <div class="area-card">

                    <div class="area-topo">
                        <div>
                            <span class="area-cidade">${area.cidade}</span>
                            <h2>${area.nome}</h2>
                        </div>

                        <span class="area-negociacao">
                            ${area.negociacao}
                        </span>
                    </div>

                    <div class="area-dados">

                        <div>
                            <small>ÁREA TOTAL</small>
                            <strong>
                                ${area.tamanho !== null
                                    ? numeroBR(area.tamanho) + " m²"
                                    : "A definir"}
                            </strong>
                        </div>

                        <div>
                            <small>VALOR / M²</small>
                            <strong>
                                ${area.valorM2 !== null
                                    ? "R$ " + numeroBR(area.valorM2)
                                    : "A definir"}
                            </strong>
                        </div>

                        <div>
                            <small>VALOR ESTIMADO</small>
                            <strong>${calcularValor(area)}</strong>
                        </div>

                        <div>
                            <small>VOCAÇÃO</small>
                            <strong>${area.vocacao}</strong>
                        </div>

                    </div>

                  <div class="area-acoes">
    <button onclick="verFichaArea(${area.id})">Ver ficha</button>
   <button onclick="editarArea(${area.id})">Editar</button>
    <button>🎯 Match</button>
   <button onclick="abrirFollowUpArea(${area.id})">📞 Follow-up</button>
    <button onclick="excluirArea(${area.id})">🗑️ Excluir</button>
</div>
</div>
            `).join("")}

        </section>
    `;
}

function mostrarInvestidores() {

    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnInvestidores.classList.add("ativo");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Investidores</h1>
                <p>Cadastro e gestão de investidores.</p>
            </div>
        </div>

        <section class="card">
            <h2>👥 Investidores</h2>
            <p>Aqui vamos cadastrar os investidores e seus perfis de investimento.</p>

           <button class="btn-nova-area" onclick="mostrarFormularioInvestidor()">
    + Novo Investidor
</button>
<div id="listaInvestidores"></div>
        </section>
    `;
    renderizarListaInvestidores();
}
function renderizarListaInvestidores() {
    const lista = document.getElementById("listaInvestidores");

    if (!lista) return;

    if (investidores.length === 0) {
        lista.innerHTML = `
            <p style="margin-top:20px;">
                Nenhum investidor cadastrado.
            </p>
        `;
        return;
    }

    lista.innerHTML = investidores.map(investidor => `
        <div class="card" style="margin-top:15px;">
            <h3>👥 ${investidor.nome}</h3>

            <p><strong>Cidade:</strong> ${investidor.cidade || "Não informada"}</p>
            <p><strong>Perfil:</strong> ${investidor.perfil || "Não informado"}</p>
            <p><strong>Temperatura:</strong> ${
    investidor.temperatura === "Quente" ? "🔥 Quente" :
    investidor.temperatura === "Frio" ? "❄️ Frio" :
    "🟡 Morno"
}</p>
            <p><strong>Interesses:</strong> ${investidor.interesses || "Não informado"}</p>

            <p>
                <strong>Investimento:</strong>
                ${investidor.valorMin ? "R$ " + investidor.valorMin.toLocaleString("pt-BR") : "A definir"}
                até
                ${investidor.valorMax ? "R$ " + investidor.valorMax.toLocaleString("pt-BR") : "A definir"}
            </p>

            <div style="margin-top:12px;">
                <button onclick="verFichaInvestidor(${investidor.id})">Ver ficha</button>
                <button onclick="editarInvestidor(${investidor.id})">Editar</button>
                <button onclick="excluirInvestidor(${investidor.id})">Excluir</button>
            </div>
        </div>
    `).join("");
}
function verFichaInvestidor(id) {
    const investidor = investidores.find(i => i.id === id);

    if (!investidor) {
        alert("Investidor não encontrado.");
        return;
    }

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Ficha do Investidor</h1>
                <p>Informações completas do investidor.</p>
            </div>
        </div>

        <section class="card">
            <h2>👥 ${investidor.nome}</h2>

            <p><strong>Telefone / WhatsApp:</strong> ${investidor.telefone || "Não informado"}</p>
            <p><strong>Cidade:</strong> ${investidor.cidade || "Não informada"}</p>
            <p><strong>Perfil:</strong> ${investidor.perfil || "Não informado"}</p>
            <p><strong>Temperatura:</strong> ${
    investidor.temperatura === "Quente" ? "🔥 Quente" :
    investidor.temperatura === "Frio" ? "❄️ Frio" :
    "🟡 Morno"
}</p>

            <p><strong>Faixa mínima:</strong>
                ${investidor.valorMin ? "R$ " + investidor.valorMin.toLocaleString("pt-BR") : "A definir"}
            </p>

            <p><strong>Faixa máxima:</strong>
                ${investidor.valorMax ? "R$ " + investidor.valorMax.toLocaleString("pt-BR") : "A definir"}
            </p>

            <p><strong>Interesses:</strong> ${investidor.interesses || "Não informado"}</p>
            <p><strong>Observações:</strong> ${investidor.observacoes || "Nenhuma observação."}</p>

            <div style="margin-top:20px;">
                <button onclick="mostrarInvestidores()">← Voltar</button>
                <button onclick="editarInvestidor(${investidor.id})">Editar</button>
            </div>
        </section>
    `;
}


function editarInvestidor(id) {
    const investidor = investidores.find(i => i.id === id);

    if (!investidor) {
        alert("Investidor não encontrado.");
        return;
    }

    mostrarFormularioInvestidor();

    document.getElementById("nomeInvestidor").value = investidor.nome || "";
    document.getElementById("telefoneInvestidor").value = investidor.telefone || "";
    document.getElementById("cidadeInvestidor").value = investidor.cidade || "";
    document.getElementById("perfilInvestidor").value = investidor.perfil || "";
    document.getElementById("valorMinInvestidor").value = investidor.valorMin || "";
    document.getElementById("valorMaxInvestidor").value = investidor.valorMax || "";
    document.getElementById("interessesInvestidor").value = investidor.interesses || "";
    document.getElementById("observacoesInvestidor").value = investidor.observacoes || "";

    const botaoSalvar = document.querySelector(".btn-nova-area");

    if (botaoSalvar) {
        botaoSalvar.textContent = "Salvar Alterações";
        botaoSalvar.onclick = () => atualizarInvestidor(id);
    }
}


function atualizarInvestidor(id) {
    const investidor = investidores.find(i => i.id === id);

    if (!investidor) return;

    investidor.nome = document.getElementById("nomeInvestidor").value.trim();
    investidor.telefone = document.getElementById("telefoneInvestidor").value.trim();
    investidor.cidade = document.getElementById("cidadeInvestidor").value.trim();
    investidor.perfil = document.getElementById("perfilInvestidor").value;
    investidor.valorMin = Number(document.getElementById("valorMinInvestidor").value) || null;
    investidor.valorMax = Number(document.getElementById("valorMaxInvestidor").value) || null;
    investidor.interesses = document.getElementById("interessesInvestidor").value.trim();
    investidor.observacoes = document.getElementById("observacoesInvestidor").value.trim();

    localStorage.setItem(
        "sistemaJhonatanInvestidores",
        JSON.stringify(investidores)
    );

    alert("Investidor atualizado com sucesso!");

    mostrarInvestidores();
}


function excluirInvestidor(id) {
    const investidor = investidores.find(i => i.id === id);

    if (!investidor) return;

    const confirmar = confirm(
        `Deseja realmente excluir o investidor "${investidor.nome}"?`
    );

    if (!confirmar) return;

    const indice = investidores.findIndex(i => i.id === id);

    if (indice !== -1) {
        investidores.splice(indice, 1);
    }

    localStorage.setItem(
        "sistemaJhonatanInvestidores",
        JSON.stringify(investidores)
    );

    mostrarInvestidores();
}
function mostrarFormularioInvestidor() {

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Novo Investidor</h1>
                <p>Cadastre o perfil e os interesses do investidor.</p>
            </div>
        </div>

        <section class="card">
            <h2>👥 Dados do Investidor</h2>

            <div class="form-grid">

                <div class="campo">
                    <label>Nome / Empresa</label>
                    <input id="nomeInvestidor" type="text" placeholder="Nome do investidor ou empresa">
                </div>

                <div class="campo">
                    <label>Telefone / WhatsApp</label>
                    <input id="telefoneInvestidor" type="text" placeholder="(27) 99999-9999">
                </div>

                <div class="campo">
                    <label>Cidade</label>
                    <input id="cidadeInvestidor" type="text" placeholder="Ex.: Linhares">
                </div>

                <div class="campo">
                    <label>Perfil</label>
                    <select id="perfilInvestidor">
                        <option value="Investidor">Investidor</option>
                        <option value="Incorporadora">Incorporadora</option>
                        <option value="Construtora">Construtora</option>
                        <option value="Loteadora">Loteadora</option>
                    </select>
                </div>
                <div class="campo">
    <label>Temperatura</label>
    <select id="temperaturaInvestidor">
        <option value="Morno" selected>🟡 Morno</option>
        <option value="Quente">🔥 Quente</option>
        <option value="Frio">❄️ Frio</option>
    </select>
</div>

                <div class="campo">
                    <label>Faixa mínima de investimento</label>
                    <input id="valorMinInvestidor" type="number" placeholder="Ex.: 500000">
                </div>

                <div class="campo">
                    <label>Faixa máxima de investimento</label>
                    <input id="valorMaxInvestidor" type="number" placeholder="Ex.: 5000000">
                </div>

                <div class="campo campo-grande">
                    <label>Interesses</label>
                    <input id="interessesInvestidor" type="text"
                           placeholder="Ex.: áreas, terrenos, incorporação, loteamento">
                </div>

                <div class="campo campo-grande">
                    <label>Observações</label>
                    <textarea id="observacoesInvestidor"
                              placeholder="Informações importantes sobre o investidor..."></textarea>
                </div>

            </div>

            <div class="acoes-form">
                <button onclick="mostrarInvestidores()">Cancelar</button>
               <button class="btn-nova-area" onclick="salvarInvestidor()">Salvar Investidor</button>
            </div>
        </section>
    `;
}
function salvarInvestidor() {

    const nome = document.getElementById("nomeInvestidor").value.trim();
    const telefone = document.getElementById("telefoneInvestidor").value.trim();
    const cidade = document.getElementById("cidadeInvestidor").value.trim();
    const perfil = document.getElementById("perfilInvestidor").value;
    const temperatura = document.getElementById("temperaturaInvestidor").value;

    const valorMin = document.getElementById("valorMinInvestidor").value;
    const valorMax = document.getElementById("valorMaxInvestidor").value;

    const interesses = document.getElementById("interessesInvestidor").value.trim();
    const observacoes = document.getElementById("observacoesInvestidor").value.trim();

    if (!nome) {
        alert("Informe o nome do investidor ou empresa.");
        return;
    }

    const novoInvestidor = {
        id: Date.now(),
        nome: nome,
        telefone: telefone,
        cidade: cidade,
        perfil: perfil,
        temperatura: temperatura,
        valorMin: valorMin ? Number(valorMin) : null,
        valorMax: valorMax ? Number(valorMax) : null,
        interesses: interesses,
        observacoes: observacoes
    };

    investidores.push(novoInvestidor);

    localStorage.setItem(
        "sistemaJhonatanInvestidores",
        JSON.stringify(investidores)
    );

    alert("Investidor cadastrado com sucesso!");

    mostrarInvestidores();
}

// ==========================================
// FORMULÁRIO - NOVA ÁREA
// ==========================================

function mostrarFormularioArea() {

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Cadastrar Nova Área</h1>
                <p>Adicione uma nova oportunidade à carteira.</p>
            </div>

            <button class="btn-voltar" onclick="mostrarAreas()">
                ← Voltar
            </button>
        </div>

        <div class="form-area">

            <div class="form-grid">

                <div class="campo">
                    <label>Nome da área</label>
                    <input id="nomeArea" type="text"
                    placeholder="Ex.: Área BR-101">
                </div>

                <div class="campo">
                    <label>Cidade</label>
                    <input id="cidadeArea" type="text"
                    placeholder="Ex.: Linhares">
                </div>

                <div class="campo">
                    <label>Bairro / Região</label>
                    <input id="bairroArea" type="text"
                    placeholder="Ex.: Bebedouro">
                </div>

                <div class="campo">
                    <label>Área total (m²)</label>
                    <input id="tamanhoArea" type="number"
                    placeholder="Ex.: 50000">
                </div>

                <div class="campo">
                    <label>Valor por m²</label>
                    <input id="valorM2Area" type="number"
                    placeholder="Ex.: 300">
                </div>

                <div class="campo">
                    <label>Tipo de negociação</label>
                    <select id="negociacaoArea">
                        <option value="Venda">Venda</option>
                        <option value="Incorporação">Incorporação</option>
                        <option value="Venda e Incorporação">
                            Venda e Incorporação
                        </option>
                    </select>
                </div>

                <div class="campo">
                    <label>Vocação</label>
                    <select id="vocacaoArea">
                        <option value="Residencial">Residencial</option>
                        <option value="Comercial">Comercial</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Rural">Rural</option>
                        <option value="Residencial e Comercial">
                            Residencial e Comercial
                        </option>
                        <option value="Comercial e Residencial">
                            Comercial e Residencial
                        </option>
                    </select>
                </div>

                <div class="campo">
                    <label>Proprietário</label>
                    <input id="proprietarioArea" type="text"
                    placeholder="Nome do proprietário">
                </div>

                <div class="campo">
                    <label>Telefone</label>
                    <input id="telefoneArea" type="text"
                    placeholder="(27) 99999-9999">
                </div>

                <div class="campo">
                    <label>Localização / Link do Maps</label>
                    <input id="localizacaoArea" type="text"
                    placeholder="Cole aqui o link do Google Maps">
                </div>

            </div>

            <div class="campo campo-grande">
                <label>Observações</label>
                <textarea id="observacoesArea"
                placeholder="Informações importantes sobre a área..."></textarea>
            </div>

            <div class="campo campo-grande">
    <label>Documentos / Fotos da Área</label>
    <input id="arquivosArea" type="file" multiple>
    <small>Adicione fotos, plantas, matrícula, apresentação e outros documentos.</small>
</div>
            <div class="form-acoes">
                <button class="btn-cancelar"
                onclick="mostrarAreas()">
                    Cancelar
                </button>

                <button class="btn-salvar"
                onclick="salvarNovaArea()">
                    Salvar Área
                </button>
            </div>

        </div>
    `;
}
// ==========================================
// SALVAR NOVA ÁREA
// ==========================================

function salvarNovaArea() {

    const nome = document.getElementById("nomeArea").value.trim();
    const cidade = document.getElementById("cidadeArea").value.trim();
    const bairro = document.getElementById("bairroArea").value.trim();
    const tamanho = document.getElementById("tamanhoArea").value;
    const valorM2 = document.getElementById("valorM2Area").value;
    const negociacao = document.getElementById("negociacaoArea").value;
    const vocacao = document.getElementById("vocacaoArea").value;
    const proprietario = document.getElementById("proprietarioArea").value.trim();
    const telefone = document.getElementById("telefoneArea").value.trim();
    const localizacao = document.getElementById("localizacaoArea").value.trim();
    const observacoes = document.getElementById("observacoesArea").value.trim();
const arquivosSelecionados = Array.from(
    document.getElementById("arquivosArea").files
);
    if (!nome || !cidade) {
        alert("Preencha pelo menos o nome da área e a cidade.");
        return;
    }

    const dadosArea = {
    nome: nome,
    cidade: cidade,
    bairro: bairro,
    tamanho: tamanho ? Number(tamanho) : null,
    valorM2: valorM2 ? Number(valorM2) : null,
    negociacao: negociacao,
    vocacao: vocacao,
    proprietario: proprietario,
    telefone: telefone,
    localizacao: localizacao,
    observacoes: observacoes
};

if (areaEmEdicao !== null) {
    const indice = areas.findIndex(area => area.id === areaEmEdicao);

    if (indice !== -1) {
        areas[indice] = {
            ...areas[indice],
            ...dadosArea
        };
    }
salvarArquivosDaArea(areaEmEdicao, arquivosSelecionados);
    areaEmEdicao = null;
} else {
   const novaArea = {
    id: Date.now(),
    ...dadosArea
};

areas.push(novaArea);

salvarArquivosDaArea(novaArea.id, arquivosSelecionados);
}

    salvarAreasNoComputador();

    alert("Área cadastrada com sucesso!");

    mostrarAreas();
}


// ==========================================
// SALVAMENTO LOCAL
// ==========================================

function salvarAreasNoComputador() {
    localStorage.setItem("sistemaJhonatanAreas", JSON.stringify(areas));
}
// ==========================================
// EXCLUIR ÁREA
// ==========================================

function excluirArea(id) {

    const area = areas.find(item => item.id === id);

    if (!area) return;

    const confirmar = confirm(
        `Deseja realmente excluir a área "${area.nome}"?`
    );

    if (!confirmar) return;

    const indice = areas.findIndex(item => item.id === id);

    if (indice !== -1) {
        areas.splice(indice, 1);
    }

    salvarAreasNoComputador();

    mostrarAreas();
}

function editarArea(id) {

    const area = areas.find(a => a.id === id);

    if (!area) {
        alert("Área não encontrada.");
        return;
    }
areaEmEdicao = id;
    mostrarFormularioArea();

    setTimeout(() => {

        document.getElementById("nomeArea").value = area.nome || "";
        document.getElementById("cidadeArea").value = area.cidade || "";
        document.getElementById("bairroArea").value = area.bairro || "";
        document.getElementById("tamanhoArea").value = area.tamanho || "";
        document.getElementById("valorM2Area").value = area.valorM2 || "";
        document.getElementById("negociacaoArea").value = area.negociacao || "";
        document.getElementById("vocacaoArea").value = area.vocacao || "";
        document.getElementById("proprietarioArea").value = area.proprietario || "";
        document.getElementById("telefoneArea").value = area.telefone || "";
        document.getElementById("localizacaoArea").value = area.localizacao || "";
        document.getElementById("observacoesArea").value = area.observacoes || "";

    }, 50);
}
function verFichaArea(id) {

    const area = areas.find(a => a.id === id);

    if (!area) {
        alert("Área não encontrada.");
        return;
    }

    conteudoPrincipal.innerHTML = `
        <div class="top">
            <div>
                <h1>${area.nome}</h1>
                <p>Ficha completa da oportunidade</p>
            </div>

            <button class="btn-voltar" onclick="mostrarMatch()">
    ← Voltar ao Match
</button>
        </div>

        <div class="form-area">

            <h2>📍 Informações da Área</h2>

            <div class="form-grid">

                <div class="campo">
                    <label>Cidade</label>
                    <strong>${area.cidade || "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Bairro / Região</label>
                    <strong>${area.bairro || "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Área total</label>
                    <strong>${area.tamanho ? numeroBR(area.tamanho) + " m²" : "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Valor por m²</label>
                    <strong>${area.valorM2 ? "R$ " + numeroBR(area.valorM2) : "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Valor estimado</label>
                    <strong>${calcularValor(area)}</strong>
                </div>

                <div class="campo">
                    <label>Tipo de negociação</label>
                    <strong>${area.negociacao || "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Vocação</label>
                    <strong>${area.vocacao || "A definir"}</strong>
                </div>

                <div class="campo">
                    <label>Proprietário</label>
                    <strong>${area.proprietario || "Não informado"}</strong>
                </div>

                <div class="campo">
                    <label>Telefone</label>
                    <strong>${area.telefone || "Não informado"}</strong>
                </div>

               <div class="campo">
    <label>Localização / Maps</label>
    ${
        area.localizacao
        ? `<a href="${area.localizacao}" target="_blank">📍 Abrir no Google Maps</a>`
        : `<strong>Não informada</strong>`
    }
</div>
            </div>

            <div class="campo campo-grande">
                <label>Observações</label>
                <strong>${area.observacoes || "Nenhuma observação cadastrada."}</strong>
            </div>
<div class="campo campo-grande">
    <label>📎 Documentos / Fotos da Área</label>
    <div id="arquivosDaArea">
        Carregando arquivos...
    </div>
</div>
        </div>
    `;
    carregarArquivosDaArea(id);
}
// ========================================
// BANCO LOCAL DE ARQUIVOS DAS ÁREAS
// ========================================

function abrirBancoArquivos() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("SistemaJhonatanArquivos", 1);

        request.onupgradeneeded = function(event) {
            const db = event.target.result;

            if (!db.objectStoreNames.contains("arquivosAreas")) {
                db.createObjectStore("arquivosAreas", {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = function(event) {
            resolve(event.target.result);
        };

        request.onerror = function(event) {
            reject(event.target.error);
        };
    });
}

async function salvarArquivosDaArea(areaId, arquivos) {
    if (!arquivos || arquivos.length === 0) return;

    const db = await abrirBancoArquivos();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            ["arquivosAreas"],
            "readwrite"
        );

        const store = transaction.objectStore("arquivosAreas");

        arquivos.forEach(arquivo => {
            store.add({
                areaId: areaId,
                nome: arquivo.name,
                tipo: arquivo.type,
                tamanho: arquivo.size,
                arquivo: arquivo,
                data: new Date().toISOString()
            });
        });

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}
async function buscarArquivosDaArea(areaId) {
    const db = await abrirBancoArquivos();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            ["arquivosAreas"],
            "readonly"
        );

        const store = transaction.objectStore("arquivosAreas");
        const request = store.getAll();

        request.onsuccess = () => {
            const arquivos = request.result.filter(
                item => item.areaId === areaId
            );

            db.close();
            resolve(arquivos);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}
async function carregarArquivosDaArea(areaId) {
    const container = document.getElementById("arquivosDaArea");

    if (!container) return;

    container.innerHTML = "Carregando arquivos...";

    try {
        const db = await abrirBancoArquivos();

        const transaction = db.transaction(
            ["arquivosAreas"],
            "readonly"
        );

        const store = transaction.objectStore("arquivosAreas");
        const request = store.getAll();

        request.onsuccess = function () {
            const arquivos = request.result.filter(
                item => item.areaId === areaId
            );

            if (arquivos.length === 0) {
                container.innerHTML = "Nenhum arquivo cadastrado.";
                db.close();
                return;
            }

           container.innerHTML = arquivos.map(item => {
    const url = URL.createObjectURL(item.arquivo);
    const ehImagem = item.tipo && item.tipo.startsWith("image/");

    if (ehImagem) {
        return `
            <div class="arquivo-area">
               <img
    src="${url}"
    alt="${item.nome}"
    onclick="abrirFoto('${url}')"
>
                <a href="${url}" target="_blank">${item.nome}</a>
            </div>
        `;
    }

    return `
        <div class="arquivo-area">
            📎 <a href="${url}" target="_blank">${item.nome}</a>
        </div>
    `;
}).join("");

            db.close();
        };

        request.onerror = function () {
            container.innerHTML = "Erro ao carregar arquivos.";
            db.close();
        };

    } catch (erro) {
        console.error(erro);
        container.innerHTML = "Erro ao carregar arquivos.";
    }
}

let galeriaFotos = [];
let fotoAtual = 0;

function abrirFoto(url) {
    galeriaFotos = Array.from(
        document.querySelectorAll("#arquivosDaArea img")
    ).map(img => img.src);

    fotoAtual = galeriaFotos.indexOf(url);

    if (fotoAtual === -1) {
        galeriaFotos = [url];
        fotoAtual = 0;
    }

    const modal = document.createElement("div");
    modal.className = "modal-foto ativo";

    modal.innerHTML = `
        <span class="fechar-modal-foto">&times;</span>

        <button class="foto-anterior" onclick="mudarFoto(-1)">
            &#10094;
        </button>

        <img id="fotoAmpliada" src="${galeriaFotos[fotoAtual]}" alt="Foto ampliada">

        <button class="foto-proxima" onclick="mudarFoto(1)">
            &#10095;
        </button>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".fechar-modal-foto").onclick = () => {
        modal.remove();
    };

    modal.onclick = (event) => {
        if (event.target === modal) {
            modal.remove();
        }
    };
}

function mudarFoto(direcao) {
    if (galeriaFotos.length <= 1) return;

    fotoAtual += direcao;

    if (fotoAtual < 0) {
        fotoAtual = galeriaFotos.length - 1;
    }

    if (fotoAtual >= galeriaFotos.length) {
        fotoAtual = 0;
    }

    document.getElementById("fotoAmpliada").src =
        galeriaFotos[fotoAtual];
}

// ========================================
// DEMANDAS
// ========================================

function mostrarDemandas() {

    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnDemandas.classList.add("ativo");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Demandas</h1>
                <p>Necessidades e oportunidades procuradas pelos investidores.</p>
            </div>
        </div>

        <section class="card">
            <h2>🔎 Demandas cadastradas</h2>
            <p>Cadastre o que seus investidores estão procurando.</p>

            <button class="btn-nova-area" onclick="mostrarFormularioDemanda()">
                + Nova Demanda
            </button>

            <div id="listaDemandas"></div>
        </section>
    `;

    renderizarListaDemandas();
}


function renderizarListaDemandas() {

    const lista = document.getElementById("listaDemandas");

    if (!lista) return;

    if (demandas.length === 0) {
        lista.innerHTML = `
            <p style="margin-top:20px;">
                Nenhuma demanda cadastrada.
            </p>
        `;
        return;
    }

    lista.innerHTML = demandas.map(demanda => `
        <div class="card" style="margin-top:15px;">
            <h3>🔎 ${demanda.titulo}</h3>

            <p><strong>Investidor:</strong> ${demanda.investidorNome || "Não informado"}</p>
            <p><strong>Cidade:</strong> ${demanda.cidade || "Não informada"}</p>
            <p><strong>Tipo:</strong> ${demanda.tipo || "Não informado"}</p>

            <p>
                <strong>Orçamento:</strong>
                ${demanda.valorMin ? "R$ " + demanda.valorMin.toLocaleString("pt-BR") : "A definir"}
                até
                ${demanda.valorMax ? "R$ " + demanda.valorMax.toLocaleString("pt-BR") : "A definir"}
            </p>
       <div class="area-acoes" style="margin-top:15px;">
    <button onclick="verFichaDemanda(${demanda.id})">Ver ficha</button>
    <button onclick="editarDemanda(${demanda.id})">Editar</button>
    <button onclick="excluirDemanda(${demanda.id})">🗑 Excluir</button>
</div>

</div>
`).join("");
}
function mostrarFormularioDemanda() {

    const opcoesInvestidores = investidores.map(investidor => `
        <option value="${investidor.id}">
            ${investidor.nome}
        </option>
    `).join("");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Nova Demanda</h1>
                <p>Cadastre o que o investidor está procurando.</p>
            </div>
        </div>

        <section class="card">
            <h2>🔎 Dados da Demanda</h2>

            <div class="form-grid">

                <div class="campo campo-grande">
                    <label>Título da Demanda</label>
                    <input id="tituloDemanda"
                           type="text"
                           placeholder="Ex.: Terreno para incorporação">
                </div>

                <div class="campo">
                    <label>Investidor</label>
                    <select id="investidorDemanda">
                        <option value="">Selecione o investidor</option>
                        ${opcoesInvestidores}
                    </select>
                </div>

                <div class="campo">
                    <label>Cidade</label>
                    <input id="cidadeDemanda"
                           type="text"
                           placeholder="Ex.: Linhares">
                </div>

                <div class="campo">
                    <label>Tipo de imóvel / negócio</label>
                    <input id="tipoDemanda"
                           type="text"
                           placeholder="Ex.: terreno, área, galpão">
                </div>
<div class="campo">
    <label>Vocação desejada</label>
    <select id="vocacaoDemanda">
        <option value="">Selecione a vocação</option>
        <option value="Residencial">Residencial</option>
        <option value="Comercial">Comercial</option>
        <option value="Industrial">Industrial</option>
        <option value="Logística">Logística</option>
        <option value="Incorporação">Incorporação</option>
        <option value="Residencial e Comercial">Residencial e Comercial</option>
    </select>
</div>
<div class="campo">
    <label>Negociação desejada</label>
    <select id="negociacaoDemanda">
        <option value="">Selecione a negociação</option>
        <option value="Venda">Venda</option>
        <option value="Locação">Locação</option>
        <option value="Venda e Locação">Venda e Locação</option>
        <option value="Permuta">Permuta</option>
        <option value="Incorporação">Incorporação</option>
        <option value="Parceria">Parceria</option>
    </select>
</div>
                <div class="campo">
                    <label>Valor mínimo</label>
                    <input id="valorMinDemanda"
                           type="number"
                           placeholder="Ex.: 500000">
                </div>

                <div class="campo">
                    <label>Valor máximo</label>
                    <input id="valorMaxDemanda"
                           type="number"
                           placeholder="Ex.: 5000000">
                </div>

                <div class="campo campo-grande">
                    <label>Observações</label>
                    <textarea id="observacoesDemanda"
                              placeholder="Localização, metragem, finalidade e outras informações importantes..."></textarea>
                </div>

            </div>

            <div class="acoes-form">
                <button onclick="mostrarDemandas()">Cancelar</button>
                <button class="btn-nova-area" onclick="salvarDemanda()">
                    Salvar Demanda
                </button>
            </div>

        </section>
    `;
}

function salvarDemanda() {

    const titulo = document.getElementById("tituloDemanda").value.trim();
    const investidorId = document.getElementById("investidorDemanda").value;
    const cidade = document.getElementById("cidadeDemanda").value.trim();
    const tipo = document.getElementById("tipoDemanda").value.trim();
    const vocacao = document.getElementById("vocacaoDemanda").value;
    const negociacao = document.getElementById("negociacaoDemanda").value;
    const valorMin = document.getElementById("valorMinDemanda").value;
    const valorMax = document.getElementById("valorMaxDemanda").value;
    const observacoes = document.getElementById("observacoesDemanda").value.trim();

    if (!titulo) {
        alert("Informe o título da demanda.");
        return;
    }

    const investidor = investidores.find(
        inv => String(inv.id) === String(investidorId)
    );

    if (demandaEmEdicao) {

        const index = demandas.findIndex(
            d => String(d.id) === String(demandaEmEdicao)
        );

        if (index !== -1) {
            demandas[index] = {
                ...demandas[index],
                titulo: titulo,
                investidorId: investidor ? investidor.id : null,
                investidorNome: investidor ? investidor.nome : "Não informado",
                cidade: cidade,
                tipo: tipo,
                vocacao: vocacao,
negociacao: negociacao,
                vocacao: vocacao,
                valorMin: valorMin ? Number(valorMin) : null,
                valorMax: valorMax ? Number(valorMax) : null,
                observacoes: observacoes
            };
        }

        demandaEmEdicao = null;
        alert("Demanda atualizada com sucesso!");

    } else {

        const novaDemanda = {
            id: Date.now(),
            titulo: titulo,
            investidorId: investidor ? investidor.id : null,
            investidorNome: investidor ? investidor.nome : "Não informado",
            cidade: cidade,
            tipo: tipo,
            vocacao: vocacao,
negociacao: negociacao,
            valorMin: valorMin ? Number(valorMin) : null,
            valorMax: valorMax ? Number(valorMax) : null,
            observacoes: observacoes
        };

        demandas.push(novaDemanda);

        alert("Demanda cadastrada com sucesso!");
    }

    localStorage.setItem(
        "sistemaJhonatanDemandas",
        JSON.stringify(demandas)
    );

    mostrarDemandas();
}
function verFichaDemanda(id) {

    const demanda = demandas.find(d => String(d.id) === String(id));
    if (!demanda) return;

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>Ficha da Demanda</h1>
                <p>Informações completas da oportunidade procurada.</p>
            </div>
        </div>

        <section class="card">
            <h2>🔎 ${demanda.titulo}</h2>

            <p><strong>Investidor:</strong> ${demanda.investidorNome || "Não informado"}</p>
            <p><strong>Cidade:</strong> ${demanda.cidade || "Não informada"}</p>
            <p><strong>Tipo:</strong> ${demanda.tipo || "Não informado"}</p>

            <p>
                <strong>Valor mínimo:</strong>
                ${demanda.valorMin ? "R$ " + demanda.valorMin.toLocaleString("pt-BR") : "A definir"}
            </p>

            <p>
                <strong>Valor máximo:</strong>
                ${demanda.valorMax ? "R$ " + demanda.valorMax.toLocaleString("pt-BR") : "A definir"}
            </p>

            <p><strong>Observações:</strong><br>
                ${demanda.observacoes || "Nenhuma observação."}
            </p>

            <div class="area-acoes" style="margin-top:20px;">
                <button onclick="mostrarDemandas()">Voltar</button>
                <button onclick="editarDemanda(${demanda.id})">Editar</button>
            </div>
        </section>
    `;
}


function editarDemanda(id) {

    const demanda = demandas.find(
        d => String(d.id) === String(id)
    );

    if (!demanda) return;

    demandaEmEdicao = demanda.id;

    mostrarFormularioDemanda();

    document.getElementById("tituloDemanda").value = demanda.titulo || "";
    document.getElementById("investidorDemanda").value = demanda.investidorId || "";
    document.getElementById("cidadeDemanda").value = demanda.cidade || "";
    document.getElementById("tipoDemanda").value = demanda.tipo || "";
    document.getElementById("vocacaoDemanda").value = demanda.vocacao || "";
    document.getElementById("negociacaoDemanda").value = demanda.negociacao || "";
    document.getElementById("valorMinDemanda").value = demanda.valorMin || "";
    document.getElementById("valorMaxDemanda").value = demanda.valorMax || "";
    document.getElementById("observacoesDemanda").value = demanda.observacoes || "";
}


function excluirDemanda(id) {

    const confirmar = confirm("Deseja realmente excluir esta demanda?");

    if (!confirmar) return;

    demandas = demandas.filter(
        d => String(d.id) !== String(id)
    );

    localStorage.setItem(
        "sistemaJhonatanDemandas",
        JSON.stringify(demandas)
    );

    mostrarDemandas();
}
function mostrarMatch() {
console.log("ENTROU NA FUNÇÃO mostrarMatch");
    // Marca Match como item ativo no menu
    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnMatch.classList.add("ativo");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>🎯 Match de Oportunidades</h1>
                <p>Cruzamento inteligente entre demandas dos investidores e áreas disponíveis.</p>
            </div>
        </div>

        <section class="card">
            <h2>🎯 Análise de Match</h2>
            <p>
                O sistema analisará as demandas cadastradas e buscará
                áreas compatíveis automaticamente.
            </p>

            <div id="listaMatches" style="margin-top: 20px;">
                <p>Preparando análise das oportunidades...</p>
            </div>
        </section>
    `;
        const listaMatches = document.getElementById("listaMatches");

    if (demandas.length === 0) {
        listaMatches.innerHTML = `
            <p>Nenhuma demanda cadastrada para analisar.</p>
        `;
        return;
    }

    if (areas.length === 0) {
        listaMatches.innerHTML = `
            <p>Nenhuma área cadastrada para comparar.</p>
        `;
        return;
    }
    const resultados = [];

demandas.forEach(demanda => {

    areas.forEach(area => {

        let pontos = 0;
        const motivos = [];

        // Cidade
        if (
            demanda.cidade &&
            area.cidade &&
            demanda.cidade.toLowerCase() === area.cidade.toLowerCase()
        ) {
            pontos += 25;
            motivos.push("Cidade compatível");
        }

        // Vocação desejada
if (
    demanda.vocacao &&
    area.vocacao &&
    area.vocacao.toLowerCase().includes(
        demanda.vocacao.toLowerCase()
    )
) {
    pontos += 25;
    motivos.push("Vocação compatível");
}
// Negociação desejada
if (
    demanda.negociacao &&
    area.negociacao &&
    area.negociacao.toLowerCase().includes(
        demanda.negociacao.toLowerCase()
    )
) {
    pontos += 25;
    motivos.push("Negociação compatível");
}
// Faixa de investimento
if (
    area.tamanho &&
    area.valorM2 &&
    (demanda.valorMin || demanda.valorMax)
) {
    const valorTotalArea = Number(area.tamanho) * Number(area.valorM2);

    const dentroMinimo =
        !demanda.valorMin ||
        valorTotalArea >= Number(demanda.valorMin);

    const dentroMaximo =
        !demanda.valorMax ||
        valorTotalArea <= Number(demanda.valorMax);

    if (dentroMinimo && dentroMaximo) {
        pontos += 25;
        motivos.push("Valor dentro da faixa de investimento");
    }
}
        if (pontos > 50) {
            resultados.push({
                demanda: demanda,
                area: area,
                pontos: pontos,
                motivos: motivos
            });
        }

    });

});

console.log("Resultados do Match:", resultados);
console.log("CHEGOU DEPOIS DOS RESULTADOS");
resultados.sort((a, b) => b.pontos - a.pontos);
function classificarMatch(pontos) {
    if (pontos >= 90) return "🔥 Excelente Match";
    if (pontos >= 75) return "✅ Bom Match";
    if (pontos >= 50) return "⚠️ Match Parcial";
    return "🔴 Baixa Compatibilidade";
}
if (resultados.length === 0) {
    listaMatches.innerHTML = `
        <p>Nenhuma compatibilidade encontrada entre as demandas e as áreas.</p>
    `;
    return;
}

listaMatches.innerHTML = resultados.map(resultado => `
    <div class="card match-card ${resultado.pontos === 100 ? "match-excelente" : "match-bom"}" style="margin-top: 15px;">
        <h3>🎯 ${resultado.demanda.titulo}</h3>

        <p>
            <strong>Investidor:</strong>
            ${resultado.demanda.investidorNome || "Não informado"}
        </p>

        <p>
            <strong>Área:</strong>
            ${resultado.area.nome}
        </p>

        <p>
            <strong>Cidade:</strong>
            ${resultado.area.cidade || "Não informada"}
        </p>

        <p>
           <strong>Compatibilidade:</strong> ${resultado.pontos}% de compatibilidade
           <br>
<strong>Classificação:</strong> ${classificarMatch(resultado.pontos)}
        </p>

        <p>
          <p>
    <strong>Motivos:</strong>
    ${resultado.motivos.join(" • ")}
</p>

<button onclick="verFichaArea(${resultado.area.id})">
    Ver Área
</button>
<button onclick="gerarPropostaMatch(${resultado.area.id}, ${resultado.demanda.id})">
    Gerar Proposta
</button>
    </div>
`).join("");
}
function gerarPropostaMatch(areaId, demandaId) {
    const area = areas.find(a => a.id === areaId);
    const demanda = demandas.find(d => d.id === demandaId);

    if (!area || !demanda) {
        alert("Não foi possível localizar os dados da proposta.");
        return;
    }

    console.log("Área selecionada:", area);
    console.log("Demanda selecionada:", demanda);

   const proposta = {
    id: Date.now(),
    areaId: area.id,
    areaNome: area.nome,
    demandaId: demanda.id,
    demandaTitulo: demanda.titulo,
    investidorId: demanda.investidorId,
    investidorNome: demanda.investidorNome,
    cidade: area.cidade,
    tamanho: area.tamanho,
    valorM2: area.valorM2,
    valorEstimado: area.tamanho && area.valorM2
        ? area.tamanho * area.valorM2
        : null,
    status: "Nova",
    criadaEm: new Date().toISOString()
};
const propostasSalvas = JSON.parse(
    localStorage.getItem("sistemaJhonatanPropostas") || "[]"
);

propostasSalvas.push(proposta);

localStorage.setItem(
    "sistemaJhonatanPropostas",
    JSON.stringify(propostasSalvas)
);
console.log("Proposta gerada:", proposta);
}
function abrirFollowUpArea(areaId) {
    const area = areas.find(item => item.id == areaId);

    if (!area) {
        alert("Área não encontrada.");
        return;
    }

   mostrarFollowUp(areaId);
   }

function mostrarFollowUp(areaId = null) {
    const areaSelecionada = areaId
    ? areas.find(item => item.id == areaId)
    : null;
    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnFollow.classList.add("ativo");


    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>📞 Follow-up</h1>
                <p>Acompanhamento de oportunidades, propostas e negociações.</p>
            </div>
        </div>

        <section class="card">
            <h2>📋 Central de Follow-up</h2>
            <p>Aqui vamos acompanhar todas as oportunidades em negociação.</p>
            ${areaSelecionada ? `
    <div class="followup-item">
        <h3>📍 ${areaSelecionada.nome}</h3>
        <p><strong>Cidade:</strong> ${areaSelecionada.cidade}</p>
        <p><strong>Área:</strong> ${areaSelecionada.tamanho} m²</p>
        <p><strong>Valor/m²:</strong> R$ ${areaSelecionada.valorM2}</p>
    </div>
` : `
    <p>Nenhuma área selecionada para follow-up.</p>
`}
        </section>
    `;
}
function mostrarProspeccao() {
    const prospeccoes = JSON.parse(
    localStorage.getItem("sistemaJhonatanProspeccoes") || "[]"
);
    document.querySelectorAll(".menu button").forEach(botao => {
        botao.classList.remove("ativo");
    });

    btnProspeccao.classList.add("ativo");

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>🗺️ Prospecção</h1>
                <p>Busca e identificação de novas oportunidades.</p>
            </div>
        </div>

        <section class="card">
    <h2>🔎 Central de Prospecção</h2>
    <p>Aqui vamos trabalhar a busca de novas áreas e oportunidades.</p>
<div id="listaProspeccoes">
    ${
        prospeccoes.length === 0
            ? `<p>Nenhuma oportunidade prospectada ainda.</p>`
            : prospeccoes.map(item => `
                <div class="card" style="margin-top: 15px;">
                    <h3>🔎 ${item.nome || "Oportunidade sem nome"}</h3>

                    <p>
                        <strong>Cidade:</strong> ${item.cidade || "Não informada"}<br>
                        <strong>Tipo:</strong> ${item.tipo || "Não informado"}<br>
                        <strong>Área:</strong> ${item.tamanho ? item.tamanho + " m²" : "Não informada"}<br>
                        <strong>Vocação:</strong> ${item.vocacao || "Não informada"}<br>
                        <strong>Negociação:</strong> ${item.negociacao || "Não informada"}<br>
                        <strong>Status:</strong> ${item.status || "Nova"}
                    </p>
                    <div class="acoes-form">
    <button onclick="editarProspeccao(${item.id})">
        ✏️ Editar
    </button>

    <button onclick="excluirProspeccao(${item.id})">
        🗑️ Excluir
    </button>

    <button onclick="qualificarProspeccao(${item.id})">
        ✅ Qualificar
    </button>
    ${item.status === "Qualificada" ? `
    <button onclick="enviarProspeccaoParaAreas(${item.id})">
        🏠 Enviar para Áreas
    </button>
` : ""}

    <button onclick="descartarProspeccao(${item.id})">
        ❌ Descartar
    </button>
</div>
                </div>
            `).join("")
    }
</div>
    <div class="acoes-form">
        <button class="btn-nova-area" onclick="mostrarFormularioProspeccao()">
            + Nova Prospecção
        </button>
    </div>
</section>
    `;
}
function mostrarFormularioProspeccao() {
    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>🔎 Nova Prospecção</h1>
                <p>Cadastre uma nova oportunidade encontrada.</p>
            </div>
        </div>

        <section class="card">
            <h2>📋 Dados da Oportunidade</h2>

            <div class="form-grid">

                <div class="campo campo-grande">
                    <label>Nome da oportunidade</label>
                    <input id="nomeProspeccao"
                           type="text"
                           placeholder="Ex.: Área próxima à BR-101">
                </div>

                <div class="campo">
                    <label>Cidade</label>
                    <input id="cidadeProspeccao"
                           type="text"
                           placeholder="Ex.: Linhares">
                </div>

                <div class="campo">
                    <label>Tipo de imóvel</label>
                    <input id="tipoProspeccao"
                           type="text"
                           placeholder="Ex.: Terreno">
                </div>

                <div class="campo">
                    <label>Área (m²)</label>
                    <input id="tamanhoProspeccao"
                           type="number"
                           placeholder="Ex.: 30000">
                </div>

                <div class="campo">
                    <label>Vocação</label>
                    <select id="vocacaoProspeccao">
                        <option value="">Selecione</option>
                        <option value="Residencial">Residencial</option>
                        <option value="Comercial">Comercial</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Logística">Logística</option>
                        <option value="Residencial e Comercial">Residencial e Comercial</option>
                    </select>
                </div>

                <div class="campo">
                    <label>Negociação</label>
                    <select id="negociacaoProspeccao">
                        <option value="">Selecione</option>
                        <option value="Venda">Venda</option>
                        <option value="Locação">Locação</option>
                        <option value="Venda e Locação">Venda e Locação</option>
                        <option value="Permuta">Permuta</option>
                        <option value="Incorporação">Incorporação</option>
                        <option value="Parceria">Parceria</option>
                    </select>
                </div>

                <div class="campo">
                    <label>Valor estimado</label>
                    <input id="valorProspeccao"
                           type="number"
                           placeholder="Ex.: 24000000">
                </div>

                <div class="campo">
                    <label>Fonte</label>
                    <input id="fonteProspeccao"
                           type="text"
                           placeholder="Ex.: Indicação, internet, proprietário">
                </div>

                <div class="campo">
                    <label>Contato</label>
                    <input id="contatoProspeccao"
                           type="text"
                           placeholder="Nome ou telefone">
                </div>

                <div class="campo campo-grande">
                    <label>Observações</label>
                    <textarea id="observacoesProspeccao"
                              placeholder="Informações importantes sobre a oportunidade..."></textarea>
                </div>

            </div>

            <div class="acoes-form">
                <button onclick="mostrarProspeccao()">Cancelar</button>
                <button class="btn-nova-area" onclick="salvarProspeccao()">
                    Salvar Prospecção
                </button>
            </div>

        </section>
    `;
}
async function salvarProspeccao() {
    const prospeccao = {
        id: Date.now(),
        nome: document.getElementById("nomeProspeccao").value.trim(),
        cidade: document.getElementById("cidadeProspeccao").value.trim(),
        tipo: document.getElementById("tipoProspeccao").value.trim(),
        tamanho: Number(document.getElementById("tamanhoProspeccao").value) || 0,
        vocacao: document.getElementById("vocacaoProspeccao").value,
        negociacao: document.getElementById("negociacaoProspeccao").value,
        valor: Number(document.getElementById("valorProspeccao").value) || 0,
        fonte: document.getElementById("fonteProspeccao").value.trim(),
        contato: document.getElementById("contatoProspeccao").value.trim(),
        observacoes: document.getElementById("observacoesProspeccao").value.trim(),
        status: "Nova",
        criadaEm: new Date().toISOString()
    };

    const lista = JSON.parse(
        localStorage.getItem("sistemaJhonatanProspeccoes") || "[]"
    );

    lista.push(prospeccao);

    localStorage.setItem(
        "sistemaJhonatanProspeccoes",
        JSON.stringify(lista)
    );

    try {
        await window.firebaseJhonatan.salvarDocumento(
            "prospeccoes",
            String(prospeccao.id),
            prospeccao
        );

        alert("Prospecção salva no computador e no Firebase.");
    } catch (erro) {
        console.error("Erro ao salvar a prospecção no Firebase:", erro);
        alert("Salva no computador, mas não foi possível enviar ao Firebase.");
    }

    mostrarProspeccao();
}
async function salvarProspeccao() {
    // Todo o código que você já tem permanece aqui.

    mostrarProspeccao();
}

// COLE A NOVA FUNÇÃO A PARTIR DAQUI

async function salvarCompromissoAgenda() {
    const titulo = document
        .getElementById("agendaTitulo")
        .value
        .trim();

    const data = document
        .getElementById("agendaData")
        .value;

    const hora = document
        .getElementById("agendaHora")
        .value;

    const descricao = document
        .getElementById("agendaDescricao")
        .value
        .trim();

    const prioridade = document
        .getElementById("agendaPrioridade")
        .value;

    const lembreteMinutos = Number(
        document.getElementById("agendaLembrete").value
    );

    if (!titulo || !data || !hora) {
        alert("Preencha o título, a data e a hora do compromisso.");
        return;
    }

    const dataHoraCompromisso = new Date(`${data}T${hora}:00`);

    if (Number.isNaN(dataHoraCompromisso.getTime())) {
        alert("A data ou a hora do compromisso é inválida.");
        return;
    }

    const dataHoraLembrete = new Date(
        dataHoraCompromisso.getTime() - lembreteMinutos * 60 * 1000
    );

    const compromisso = {
        id: Date.now(),
        titulo: titulo,
        data: data,
        hora: hora,
        descricao: descricao,
        prioridade: prioridade,
        lembreteMinutos: lembreteMinutos,
        compromissoEm: dataHoraCompromisso.toISOString(),
        lembreteEm: dataHoraLembrete.toISOString(),
        status: "Pendente",
        criadaEm: new Date().toISOString()
    };

    const lista = JSON.parse(
        localStorage.getItem("sistemaJhonatanAgenda") || "[]"
    );

    lista.push(compromisso);

    localStorage.setItem(
        "sistemaJhonatanAgenda",
        JSON.stringify(lista)
    );

    try {
        await window.firebaseJhonatan.salvarDocumento(
            "agenda",
            String(compromisso.id),
            compromisso
        );

        alert("Compromisso salvo no computador e no Firebase.");
    } catch (erro) {
        console.error(
            "Erro ao salvar o compromisso no Firebase:",
            erro
        );

        alert(
            "Compromisso salvo no computador, mas não foi possível enviar ao Firebase."
        );
    }

    mostrarAgenda();
}
function qualificarProspeccao(id) {
    const lista = JSON.parse(
        localStorage.getItem("sistemaJhonatanProspeccoes") || "[]"
    );

    const index = lista.findIndex(item => item.id == id);

    if (index === -1) {
        alert("Prospecção não encontrada.");
        return;
    }

    lista[index].status = "Qualificada";

    localStorage.setItem(
        "sistemaJhonatanProspeccoes",
        JSON.stringify(lista)
    );

    mostrarProspeccao();
}
function enviarProspeccaoParaAreas(id) {
    const prospeccoes = JSON.parse(
        localStorage.getItem("sistemaJhonatanProspeccoes") || "[]"
    );

    const prospeccao = prospeccoes.find(item => item.id == id);

    if (!prospeccao) {
        alert("Prospecção não encontrada.");
        return;
    }

    if (prospeccao.status !== "Qualificada") {
        alert("A prospecção precisa estar qualificada.");
        return;
    }

    const novaArea = {
        id: Date.now(),
        nome: prospeccao.nome || "Nova área",
        cidade: prospeccao.cidade || "",
        tamanho: prospeccao.tamanho || null,
        valorM2: null,
        negociacao: prospeccao.negociacao || "",
        vocacao: prospeccao.vocacao || "",
        origem: "Prospecção"
    };

    areas.push(novaArea);
    salvarAreasNoComputador();

    prospeccao.status = "Convertida em Área";

    localStorage.setItem(
        "sistemaJhonatanProspeccoes",
        JSON.stringify(prospeccoes)
    );

    mostrarAreas();
}
function formatarDataAgenda(data) {
    if (!data) {
        return "";
    }

    const partes = data.split("-");

    if (partes.length !== 3) {
        return data;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}
function mostrarAgenda() {
    document
        .querySelectorAll(".menu button")
        .forEach((botao) => {
            botao.classList.remove("ativo");
        });

    btnAgenda.classList.add("ativo");

    const compromissos = JSON.parse(
        localStorage.getItem(
            "sistemaJhonatanAgenda"
        ) || "[]"
    );

    compromissos.sort((a, b) => {
        const dataA = new Date(
            `${a.data}T${a.hora}`
        );

        const dataB = new Date(
            `${b.data}T${b.hora}`
        );

        return dataA - dataB;
    });

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>📅 Agenda</h1>
                <p>
                    Organize seus compromissos e tarefas.
                </p>
            </div>
        </div>

        <section class="card">
            <h2>📋 Agenda de Hoje</h2>

            <p>
                Aqui vamos acompanhar seus compromissos,
                ligações e tarefas.
            </p>

            <div id="listaAgenda"></div>

            ${
                compromissos.length === 0
                    ? `
                        <p>
                            Nenhum compromisso cadastrado.
                        </p>
                    `
                    : compromissos
                        .map(
                            (item) => `
                                <div class="card">
                                    <h3>
                                        📌 ${item.titulo}
                                    </h3>

                                    <div class="acoes-agenda">
                                        <button
                                            class="btn-editar-agenda"
                                            onclick="editarCompromissoAgenda(${item.id})"
                                        >
                                            ✏️ Editar
                                        </button>

                                        <button
                                            class="btn-editar-agenda"
                                            onclick="adicionarAoGoogleAgenda(${item.id})"
                                        >
                                            📆 Google Agenda
                                        </button>

                                        <button
                                            class="btn-excluir-agenda"
                                            onclick="excluirCompromissoAgenda(${item.id})"
                                        >
                                            🗑️ Excluir
                                        </button>
                                    </div>

                                    <p>
                                        <strong>Data:</strong>
                                        ${formatarDataAgenda(item.data)}
                                    </p>

                                    <p>
                                        <strong>Hora:</strong>
                                        ${item.hora}
                                    </p>

                                    <p>
                                        <strong>Prioridade:</strong>
                                        ${item.prioridade}
                                    </p>

                                    ${
                                        item.descricao
                                            ? `
                                                <p>
                                                    <strong>Descrição:</strong>
                                                    ${item.descricao}
                                                </p>
                                            `
                                            : ""
                                    }
                                </div>
                            `
                        )
                        .join("")
            }

            <div class="acoes-form">
                <button
                    class="btn-nova-area"
                    onclick="mostrarFormularioAgenda()"
                >
                    + Novo Compromisso
                </button>

                <button
                    class="btn-editar-agenda"
                    onclick="window.firebaseJhonatan.ativarNotificacoesAgenda()"
                >
                    🔔 Ativar Alertas
                </button>
            </div>
        </section>
    `;
}
function adicionarAoGoogleAgenda(id) {
    const compromissos = JSON.parse(
        localStorage.getItem(
            "sistemaJhonatanAgenda"
        ) || "[]"
    );

    const compromisso = compromissos.find(
        (item) =>
            String(item.id) === String(id)
    );

    if (!compromisso) {
        alert(
            "Não foi possível localizar o compromisso."
        );

        return;
    }

    const inicio = new Date(
        `${compromisso.data}T${compromisso.hora}:00`
    );

    if (Number.isNaN(inicio.getTime())) {
        alert(
            "A data ou a hora do compromisso é inválida."
        );

        return;
    }

    const fim = new Date(
        inicio.getTime() + 60 * 60 * 1000
    );

    function formatarDataGoogle(data) {
        return data
            .toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}/, "");
    }

    const lembrete =
        compromisso.lembreteMinutos || 60;

    const detalhes = [
        compromisso.descricao || "",
        "",
        `Prioridade: ${compromisso.prioridade || "Normal"}`,
        `Lembrete escolhido no Sistema Jhonatan: ${lembrete} minutos antes`
    ]
        .filter(Boolean)
        .join("\n");

    const parametros = new URLSearchParams({
        action: "TEMPLATE",
        text:
            compromisso.titulo ||
            "Compromisso",
        dates:
            `${formatarDataGoogle(inicio)}/` +
            `${formatarDataGoogle(fim)}`,
        details: detalhes,
        ctz: "America/Sao_Paulo"
    });

    const enderecoGoogle =
        "https://calendar.google.com/calendar/render?" +
        parametros.toString();

    window.open(
        enderecoGoogle,
        "_blank",
        "noopener,noreferrer"
    );
}
function mostrarFormularioAgenda() {
    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>📅 Novo Compromisso</h1>
                <p>Cadastre um compromisso na sua agenda.</p>
            </div>
        </div>

        <section class="card">
            <div class="campo">
                <label>Título</label>
                <input type="text" id="agendaTitulo" placeholder="Ex.: Ligar para cliente">
            </div>

            <div class="campo">
                <label>Data</label>
                <input type="date" id="agendaData">
            </div>

            <div class="campo">
                <label>Hora</label>
                <input type="time" id="agendaHora">
            </div>

            <div class="campo">
                <label>Descrição</label>
                <textarea id="agendaDescricao" placeholder="Detalhes do compromisso"></textarea>
            </div>

            <div class="campo">
                <label>Prioridade</label>
                <select id="agendaPrioridade">
                    <option value="Normal">Normal</option>
                    <option value="Alta">Alta</option>
                    <option value="Urgente">Urgente</option>
                </select>
            </div>

            <div class="campo">
                <label>Lembrete</label>
                <select id="agendaLembrete">
                    <option value="0">No horário do compromisso</option>
                    <option value="15">15 minutos antes</option>
                    <option value="30">30 minutos antes</option>
                    <option value="60" selected>1 hora antes</option>
                    <option value="120">2 horas antes</option>
                    <option value="1440">1 dia antes</option>
                </select>
            </div>

            <div class="acoes-form">
                <button class="btn-nova-area" onclick="salvarCompromissoAgenda()">
                    💾 Salvar Compromisso
                </button>

                <button onclick="mostrarAgenda()">
                    ↩ Voltar
                </button>
            </div>
        </section>
    `;
}

async function salvarCompromissoAgenda() {
    const titulo = document.getElementById("agendaTitulo").value.trim();
    const data = document.getElementById("agendaData").value;
    const hora = document.getElementById("agendaHora").value;
    const descricao = document.getElementById("agendaDescricao").value.trim();
    const prioridade = document.getElementById("agendaPrioridade").value;
    const lembreteMinutos = Number(
        document.getElementById("agendaLembrete").value
    );

    if (!titulo || !data || !hora) {
        alert("Preencha título, data e hora.");
        return;
    }

    const compromisso = {
        id: Date.now(),
        titulo: titulo,
        data: data,
        hora: hora,
        descricao: descricao,
        prioridade: prioridade,
        lembreteMinutos: lembreteMinutos,
        concluido: false,
        alertaEnviado: false,
        criadaEm: new Date().toISOString()
    };

    const compromissos = JSON.parse(
        localStorage.getItem("sistemaJhonatanAgenda") || "[]"
    );

    compromissos.push(compromisso);

    localStorage.setItem(
        "sistemaJhonatanAgenda",
        JSON.stringify(compromissos)
    );

    let notificacoesPermitidas = false;

    if ("Notification" in window) {
        try {
            const permissao = Notification.permission === "default"
                ? await Notification.requestPermission()
                : Notification.permission;

            notificacoesPermitidas = permissao === "granted";
        } catch (erro) {
            console.error("Erro ao solicitar notificações:", erro);
        }
    }

    try {
        if (!window.firebaseJhonatan) {
            throw new Error("O Firebase ainda não foi carregado.");
        }

        if (!window.firebaseJhonatan.usuarioAtual()) {
            throw new Error("É necessário entrar com o Google.");
        }

        await window.firebaseJhonatan.salvarDocumento(
            "agenda",
            String(compromisso.id),
            compromisso
        );

        if (notificacoesPermitidas) {
            alert(
                "Compromisso salvo no computador e no Firebase.\n\n" +
                "A permissão para notificações está ativa."
            );
        } else {
            alert(
                "Compromisso salvo no computador e no Firebase.\n\n" +
                "As notificações ainda não estão permitidas neste aparelho."
            );
        }
    } catch (erro) {
        console.error("Erro ao salvar o compromisso no Firebase:", erro);

        alert(
            "Compromisso salvo neste aparelho, mas não foi possível enviar ao Firebase."
        );
    }

    mostrarAgenda();
}

async function excluirCompromissoAgenda(id) {
    const confirmar = confirm(
        "Deseja realmente excluir este compromisso?"
    );

    if (!confirmar) {
        return;
    }

    try {
        if (!window.firebaseJhonatan) {
            throw new Error(
                "O Firebase ainda não foi carregado."
            );
        }

        if (!window.firebaseJhonatan.usuarioAtual()) {
            throw new Error(
                "É necessário entrar com o Google."
            );
        }

        await window.firebaseJhonatan.excluirDocumento(
            "agenda",
            String(id)
        );

        const compromissos = JSON.parse(
            localStorage.getItem(
                "sistemaJhonatanAgenda"
            ) || "[]"
        );

        const novosCompromissos =
            compromissos.filter(
                (item) =>
                    String(item.id) !== String(id)
            );

        localStorage.setItem(
            "sistemaJhonatanAgenda",
            JSON.stringify(novosCompromissos)
        );

        mostrarAgenda();

        alert(
            "Compromisso excluído em todos os aparelhos."
        );
    } catch (erro) {
        console.error(
            "Erro ao excluir o compromisso:",
            erro
        );

        alert(
            "Não foi possível excluir o compromisso. " +
            "Verifique a conexão com o Firebase."
        );
    }
}
function editarCompromissoAgenda(id) {
    const compromissos = JSON.parse(
        localStorage.getItem("sistemaJhonatanAgenda") || "[]"
    );

    const compromisso = compromissos.find(item => item.id === id);

    if (!compromisso) {
        alert("Compromisso não encontrado.");
        return;
    }

    conteudoPrincipal.innerHTML = `
        <div class="topo">
            <div>
                <h1>✏️ Editar Compromisso</h1>
                <p>Altere os dados do compromisso.</p>
            </div>
        </div>

        <section class="card">

            <div class="campo">
                <label>Título</label>
                <input type="text"
                       id="agendaTitulo"
                       value="${compromisso.titulo}">
            </div>

            <div class="campo">
                <label>Data</label>
                <input type="date"
                       id="agendaData"
                       value="${compromisso.data}">
            </div>

            <div class="campo">
                <label>Hora</label>
                <input type="time"
                       id="agendaHora"
                       value="${compromisso.hora}">
            </div>

            <div class="campo">
                <label>Descrição</label>
                <textarea id="agendaDescricao">${compromisso.descricao || ""}</textarea>
            </div>

            <div class="campo">
                <label>Prioridade</label>
                <select id="agendaPrioridade">
                    <option value="Normal" ${compromisso.prioridade === "Normal" ? "selected" : ""}>Normal</option>
                    <option value="Alta" ${compromisso.prioridade === "Alta" ? "selected" : ""}>Alta</option>
                    <option value="Urgente" ${compromisso.prioridade === "Urgente" ? "selected" : ""}>Urgente</option>
                </select>
            </div>
<div class="campo">
    <label>Lembrete</label>
    <select id="agendaLembrete">
        <option value="0" ${Number(compromisso.lembreteMinutos) === 0 ? "selected" : ""}>No horário</option>
        <option value="15" ${Number(compromisso.lembreteMinutos) === 15 ? "selected" : ""}>15 minutos antes</option>
        <option value="30" ${Number(compromisso.lembreteMinutos) === 30 ? "selected" : ""}>30 minutos antes</option>
        <option value="60" ${Number(compromisso.lembreteMinutos ?? 60) === 60 ? "selected" : ""}>1 hora antes</option>
        <option value="120" ${Number(compromisso.lembreteMinutos) === 120 ? "selected" : ""}>2 horas antes</option>
        <option value="1440" ${Number(compromisso.lembreteMinutos) === 1440 ? "selected" : ""}>1 dia antes</option>
    </select>
</div>
            <div class="acoes-form">
                <button onclick="mostrarAgenda()">
                    ↩ Cancelar
                </button>

                <button class="btn-nova-area"
                        onclick="atualizarCompromissoAgenda(${id})">
                    💾 Salvar Alterações
                </button>
            </div>

        </section>
    `;
}
function atualizarCompromissoAgenda(id) {
    const compromissos = JSON.parse(
        localStorage.getItem("sistemaJhonatanAgenda") || "[]"
    );

    const index = compromissos.findIndex(item => item.id === id);

    if (index === -1) {
        alert("Compromisso não encontrado.");
        return;
    }

    const titulo = document.getElementById("agendaTitulo").value.trim();
    const data = document.getElementById("agendaData").value;
    const hora = document.getElementById("agendaHora").value;
    const descricao = document.getElementById("agendaDescricao").value.trim();
    const prioridade = document.getElementById("agendaPrioridade").value;
    const lembrete = Number(
        document.getElementById("agendaLembrete").value
    );

    if (!titulo || !data || !hora) {
        alert("Preencha título, data e hora.");
        return;
    }

    compromissos[index].titulo = titulo;
    compromissos[index].data = data;
    compromissos[index].hora = hora;
    compromissos[index].descricao = descricao;
    compromissos[index].prioridade = prioridade;
    compromissos[index].lembrete = lembrete;
    compromissos[index].alertaEnviado = false;

    localStorage.setItem(
        "sistemaJhonatanAgenda",
        JSON.stringify(compromissos)
    );

    alert("Compromisso atualizado com sucesso!");
    mostrarAgenda();
}

window.addEventListener("prospeccoesFirebaseAtualizadas", (evento) => {
    const recebidas = Array.isArray(evento.detail)
        ? evento.detail
        : [];

    const salvasNoAparelho = JSON.parse(
        localStorage.getItem("sistemaJhonatanProspeccoes") || "[]"
    );

    const prospeccoesPorId = new Map(
        salvasNoAparelho.map((item) => [String(item.id), item])
    );

    recebidas.forEach((item) => {
        const identificador = String(item.id);

        prospeccoesPorId.set(identificador, {
            ...prospeccoesPorId.get(identificador),
            ...item
        });
    });

    const prospeccoesSincronizadas =
        Array.from(prospeccoesPorId.values());

    localStorage.setItem(
        "sistemaJhonatanProspeccoes",
        JSON.stringify(prospeccoesSincronizadas)
    );

    if (document.getElementById("listaProspeccoes")) {
        mostrarProspeccao();
    }
});
window.addEventListener(
    "agendaFirebaseAtualizada",
    (evento) => {
        const compromissos = evento.detail || [];

        localStorage.setItem(
            "sistemaJhonatanAgenda",
            JSON.stringify(compromissos)
        );

        if (document.getElementById("listaAgenda")) {
            mostrarAgenda();
        }
    }
);