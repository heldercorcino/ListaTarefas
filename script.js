// 1. Seleção de elementos pelo ID no DOM
const campoTarefa = document.getElementById("campo-tarefa");
const btnAdicionar = document.getElementById("btn-adicionar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

// 2. Variáveis de estado na memória
let tarefas = [];
let filtroAtual = "todas";

// 3. Função para renderizar/desenhar os elementos no DOM
function renderizar() {
  lista.innerHTML = ""; // Limpa o conteúdo do elemento no DOM

  // Filtra o array de tarefas
  const filtradas = tarefas.filter(t => {
    if (filtroAtual === "pendentes") return !t.concluida;
    if (filtroAtual === "concluidas") return t.concluida;
    return true;
  });

  // Constrói os elementos <li> dinamicamente
  filtradas.forEach(t => {
    const li = document.createElement("li");
    if (t.concluida) li.classList.add("concluida");

    li.innerHTML = `
      <input type="checkbox" ${t.concluida ? "checked" : ""} onchange="mudarStatus(${t.id})">
      <span>${t.texto}</span>
      <button onclick="editar(${t.id})">Editar</button>
      <button onclick="excluir(${t.id})">Excluir</button>
    `;

    lista.appendChild(li); // Adiciona o nó filho no DOM
  });

  // Atualiza o texto do contador
  const pendentes = tarefas.filter(t => !t.concluida).length;
  contador.textContent = `${pendentes} pendentes`;
}

// 4. Adicionar nova tarefa
btnAdicionar.addEventListener("click", function() {
  const texto = campoTarefa.value;
  if (texto === "") return;

  tarefas.push({ id: Date.now(), texto: texto, concluida: false });
  campoTarefa.value = "";
  renderizar();
});

// 5. Funções de suporte do CRUD
function mudarStatus(id) {
  const t = tarefas.find(item => item.id === id);
  if (t) t.concluida = !t.concluida;
  renderizar();
}

function editar(id) {
  const t = tarefas.find(item => item.id === id);
  if (!t) return;
  const novoTexto = prompt("Novo texto:", t.texto);
  if (novoTexto) {
    t.texto = novoTexto;
    renderizar();
  }
}

function excluir(id) {
  tarefas = tarefas.filter(item => item.id !== id);
  renderizar();
}

function limparConcluidas() {
  tarefas = tarefas.filter(t => !t.concluida);
  renderizar();
}

function filtrar(tipo) {
  filtroAtual = tipo;
  renderizar();
}

// Primeira execução para preparar a tela
renderizar();