// Função para abrir o modal
function abrirModal() {
    document.getElementById('modalLogin').style.display = 'flex';
}

// Função para fechar o modal
function fecharModal() {
    document.getElementById('modalLogin').style.display = 'none';
}
// Função para abrir o menu
function abrirMenu() {
    document.getElementById('idmenu').style.display = 'flex';
}

// Função para fechar o menu
function fecharMenu() {
    document.getElementById('idmenu').style.display = 'none';
}

// Fecha o modal e menu se clicar fora do conteúdo
window.onclick = function (event) {
    const modal = document.getElementById('modalLogin');
    const menu = document.getElementById('idmenu');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
    if (event.target == menu) {
        menu.style.display = 'none';
    }
}

let sugestoes;

window.onload = function () {
    sugestoes = JSON.parse(localStorage.getItem('sugestões') || '[]');
    renderSugestoes();
};

document.getElementById('form-sugestao').addEventListener('submit', async (event) => {
    event.preventDefault();

    const sugestao = document.getElementById('textSugest');

    sugestoes.push({
        sugestao: sugestao.value,
    });

    localStorage.setItem('sugestões', JSON.stringify(sugestoes))

    renderSugestoes()
});

function renderSugestoes() {
    const tabela = document.getElementById('sugestoesRender')
    tabela.innerHTML = '';

    sugestoes.forEach((sugestao, index) => {
        const div = document.createElement('tr')

        div.innerHTML = `
            <td>${index} ${sugestao.sugestao}</td>
        `

        tabela.appendChild(div);
    })
}


