let produtos = []
let produtoPendente = null

// esperar carreganr antes
fetch("./produtos/produtos.json").then(res => res.json()).then(dados => {
    produtos = dados
    mostrarProdutos()
});

// os produtos
function mostrarProdutos(lista) {
    const area = document.getElementById("produtos")
    area.innerHTML = ""

    lista.forEach(p => {
        const card = document.createElement("div")
        card.className = "card"

        const imagem = document.createElement("div")
        imagem.className = "imagem-fake"

        const nome = document.createElement("h3")
        nome.textContent = p.nome

        const preco = document.createElement("p")
        preco.className = "preço"
        preco.textContent = `R$ ${p.preco}` 

        const botao = document.createElement("button")
        botao.className = "btn-comprar"
        botao.textContent = "🛒Comprar"

        botao.addEventListener("click", () => adicionarAoCarrinho(p))

        card.appendChild(imagem)
        card.appendChild(nome)
        card.appendChild(preco)
        card.appendChild(botao)
        area.appendChild(card)
    })
}

// painel do carrinho
function abrirPainel() {
    const painel = document.getElementById("painel-login")
    painel.classList.add("ativo")

    if(!usuarioLogado) {
        painel.innerHTML = `
        <button class="fechar" onclick="fecharPainel()">x</button>
        <h2>Login necessário</h2>
        <p>Faça login para comprar.</p>
        `
    } else {
        mostrarCarrinho()
    }
}
function fecharPainel() {
    const painel = document.getElementById("painel-login")
    painel.classList.remove("ativo")
    painel.innerHTML = ""
}

// a function mostrar o carrinho
function mostrarCarrinho() {
    const painel = document.getElementById("painel-login")
    painel.classList.add("ativo")

    let html = `
    <button class="fechar" onclick="fecharPainel()">x</button>
    <h2>Carrinho</h2>
    `

    if (Object.keys(carrinho).length === 0) {
        html += "<p>Carrinho vazio</p>"
    } else {
        Object.values(carrinho).forEach(p => {
            html += `
            <div>
                <strong>${p.nome}</strong> (x${p.qtd})
                <button onclick="remover('${p.nome}')">Remover</button>
            </div>`
        })
        html += `<button class="btn-comprar">Finalizar Compra</button>`
    }
    painel.innerHTML = html
}

function remover(nome) {
    delete carrinho[nome]
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    mostrarCarrinho()
}

function filtrar(categoria) {
    if (categoria === "todos") {
        mostrarProdutos(produtos)
    } else {
        const filtrados = produtos.filter(p => p.categoria === categoria)
        mostrarProdutos(filtrados.slice(0, 6))
    }
}

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || {}
let usuarioLogado = JSON.parse(localStorage.getItem("usuario"))

function adicionarAoCarrinho(produto) {
    if (!usuarioLogado) {
        produtoPendente = produto
        abrirPainel()
        return
    }

    carrinho[produto.nome] = carrinho[produto.nome]
        ? { ...produto, qtd: carrinho[produto.nome].qtd + 1 }
        : { ...produto, qtd: 1 }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    mostrarCarrinho()
}

document.getElementById("btn-login").onclick = () => {
    document.getElementById("modal-login").style.display = "flex"
};

function registrar() {
    const usuario = usuarioInput()
    localStorage.setItem("usuario", JSON.stringify(usuario))
    usuarioLogado = usuario
    fecharModal()

    if (produtoPendente) {
        adicionarAoCarrinho(produtoPendente)
        produtoPendente = null
    }
}

function login() {
    const usuario = usuarioInput()
    const salvo = JSON.parse(localStorage.getItem("usuario"))

    if (!salvo || salvo.nome !== usuario.nome || salvo.senha !== usuario.senha) {
        alert("Usuário ou senha inválidos")
        return
    }

    usuarioLogado = salvo
    fecharModal()

    if (produtoPendente) {
        adicionarAoCarrinho(produtoPendente)
        produtoPendente = null
    }
}

function usuarioInput() {
    return {
        nome: document.getElementById("usuario").value,
        senha: document.getElementById("senha").value
    }
}

function fecharModal() {
    document.getElementById("modal-login").style.display = "none"
}