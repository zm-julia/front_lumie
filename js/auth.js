// Favicon (ícone da aba do navegador): só entra por aqui se a página não tiver o <link rel="icon"> no HTML
(function colocarFavicon() {
    if (document.querySelector('link[rel="icon"], link[rel="shortcut icon"]')) return

    const icones = [
        { rel: 'icon', href: 'favicon.ico?v=2', sizes: 'any' },
        { rel: 'icon', href: 'img/favicon-32.png?v=2', type: 'image/png', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: 'img/apple-touch-icon.png?v=2' }
    ]

    icones.forEach((icone) => {
        const link = document.createElement('link')
        Object.entries(icone).forEach(([chave, valor]) => link.setAttribute(chave, valor))
        document.head.appendChild(link)
    })
})()


function getUsuarioLogado() {
    const usuario = localStorage.getItem('usuario')
    return usuario ? JSON.parse(usuario) : null
}

function estaLogado() {
    return !!localStorage.getItem('token')
}

function ehAdmin() {
    const usuario = getUsuarioLogado()
    return usuario && usuario.tipo_usuario === 'ADMIN'
}

function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    window.location.href = 'index.html'
}

const ICONE_CORACAO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C7 17.2 3 13.7 3 9.6 3 7.2 4.8 5.500 7 5.500c1.900 0 3.800 1.100 5 3 1.200-1.900 3.100-3 5-3 2.200 0 4 1.700 4 4.100 0 4.100-4 7.600-9 10.900z"/></svg>'
const ICONE_SACOLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/></svg>'
const ICONE_BUSCA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>'

// Busca do menu: leva o termo para a vitrine (index.html), que filtra os produtos
function buscarNaLoja(evento) {
    evento.preventDefault()
    const termo = document.getElementById('buscaNav').value.trim()
    window.location.href = `index.html${termo ? '?busca=' + encodeURIComponent(termo) : ''}#catalogo`
}

function montarNavbar() {
    const nav = document.getElementById('navbar')
    if (!nav) return

    const logado = estaLogado()
    const usuario = getUsuarioLogado()
    const qtdCarrinho = obterCarrinho().reduce((total, item) => total + item.quantidade, 0)
    let qtdFavoritos = 0
    try {
        const favoritos = JSON.parse(localStorage.getItem('favoritos'))
        qtdFavoritos = Array.isArray(favoritos) ? favoritos.length : 0
    } catch (err) {
        qtdFavoritos = 0
    }

    let areaConta = ''

    if (logado && usuario) {
        areaConta = `
            <details class="menu-conta">
                <summary>Olá, ${usuario.nome.split(' ')[0]} <span class="seta">▾</span></summary>
                <div class="menu-conta-lista">
                    <a href="perfil.html">Minha conta</a>
                    <a href="pedidos.html">Meus Pedidos</a>
                    <a href="meus-agendamentos.html">Meus Agendamentos</a>
                    <button onclick="logout()">Sair</button>
                </div>
            </details>
        `
        if (usuario.tipo_usuario === 'ADMIN') {
            areaConta += `<a href="admin.html" class="btn-destaque">Painel Admin</a>`
        }
    } else {
        areaConta = `
            <a href="login.html" class="link-entrar">Entrar</a>
            <a href="cadastro.html" class="btn-destaque">Criar conta</a>
        `
    }

    nav.innerHTML = `
        <div class="container">
            <a href="index.html" class="logo">LUMIÉ<small>BEAUTY &amp; PROFESSIONALS</small></a>
            <div class="nav-links nav-centro">
                <a href="index.html">Shop</a>
                <a href="beauty-match.html">Beauty Match</a>
                <a href="profissionais.html">Professionals</a>
                <a href="sobre.html">Sobre nós</a>
            </div>
            <div class="nav-direita">
                <form class="busca-nav" onsubmit="buscarNaLoja(event)">
                    <input type="search" id="buscaNav" placeholder="Buscar produtos...">
                    <button type="submit" aria-label="Buscar">${ICONE_BUSCA}</button>
                </form>
                <a href="favoritos.html" class="nav-icone" title="Favoritos">
                    ${ICONE_CORACAO}<span class="rotulo">Favoritos</span><span class="carrinho-badge">${qtdFavoritos}</span>
                </a>
                <a href="carrinho.html" class="nav-icone" title="Carrinho">
                    ${ICONE_SACOLA}<span class="carrinho-badge">${qtdCarrinho}</span>
                </a>
                ${areaConta}
            </div>
        </div>
    `
}

// Fecha o menu "Olá, Nome" ao clicar fora dele
document.addEventListener('click', (evento) => {
    const menu = document.querySelector('.menu-conta[open]')
    if (menu && !menu.contains(evento.target)) menu.removeAttribute('open')
})

document.addEventListener('DOMContentLoaded', montarNavbar)
