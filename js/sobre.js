
// =====================================================================
// CONFIGURAÇÃO DA PÁGINA "SOBRE NÓS" (edite aqui, sem mexer no resto)
// =====================================================================
// Nomes da equipe: deixe a lista vazia [] para não mostrar a seção de equipe.
// Exemplo: const EQUIPE = [{ nome: 'Ana Souza', funcao: 'Back-end' }, { nome: 'Maria Lima', funcao: 'Front-end' }]
const EQUIPE = [
    { nome: 'Julia Monteiro' }
]

// Canais de contato: o que ficar vazio ('') simplesmente não aparece.
// Exemplo: email: 'contato@lumie.com.br', instagram: 'https://instagram.com/lumie'
const CONTATO = {
    email: 'juliazamarchimonteiro@gmail.com',
    instagram: 'https://instagram.com/zm.juliaa'
}


// ---------- Aparecer suavemente ao rolar a página ----------
function iniciarAnimacoes() {
    const itens = document.querySelectorAll('.revelar')
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduzir || !('IntersectionObserver' in window)) return

    document.documentElement.classList.add('js-reveal')

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel')
                observador.unobserve(entrada.target)
            }
        })
    }, { threshold: 0.12 })

    itens.forEach((item) => observador.observe(item))
}


// ---------- Número que "sobe" até o valor final ----------
function animarNumero(elemento, destino, casas = 0) {
    const formatar = (valor) => valor.toFixed(casas).replace('.', ',')
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduzir || destino === 0) {
        elemento.textContent = formatar(destino)
        return
    }

    const duracao = 1100
    const inicio = performance.now()

    function passo(agora) {
        const progresso = Math.min((agora - inicio) / duracao, 1)
        const suave = 1 - Math.pow(1 - progresso, 3)
        elemento.textContent = formatar(destino * suave)
        if (progresso < 1) requestAnimationFrame(passo)
    }

    requestAnimationFrame(passo)
}


// ---------- Dados reais do banco ----------
async function carregarDadosSobre() {
    const [produtos, profissionais, categorias] = await Promise.all([
        apiFetch('/produtos').catch(() => null),
        apiFetch('/profissionais').catch(() => null),
        apiFetch('/categorias').catch(() => null)
    ])

    preencherNumeros(produtos, profissionais)
    renderizarProfissionais(profissionais)
    preencherRodape(categorias)
}

function preencherNumeros(produtos, profissionais) {
    if (produtos) animarNumero(document.getElementById('numProdutos'), produtos.length)

    if (profissionais) {
        animarNumero(document.getElementById('numProfissionais'), profissionais.length)

        // Média ponderada: profissionais com mais avaliações pesam mais
        let totalAvaliacoes = 0
        let somaNotas = 0
        profissionais.forEach((p) => {
            if (p.avaliacaoMedia !== null && p.avaliacaoMedia !== undefined && p.totalAvaliacoes) {
                totalAvaliacoes += p.totalAvaliacoes
                somaNotas += Number(p.avaliacaoMedia) * p.totalAvaliacoes
            }
        })

        animarNumero(document.getElementById('numAvaliacoes'), totalAvaliacoes)
        if (totalAvaliacoes > 0) {
            animarNumero(document.getElementById('numNota'), somaNotas / totalAvaliacoes, 1)
        }
    }
}

function renderizarProfissionais(profissionais) {
    const area = document.getElementById('sobreProfissionais')

    if (!profissionais) {
        area.innerHTML = `<p class="vazio">Não foi possível carregar as profissionais agora.</p>`
        return
    }

    if (profissionais.length === 0) {
        area.innerHTML = `<p class="vazio">Em breve novas profissionais por aqui.</p>`
        return
    }

    area.innerHTML = profissionais.slice(0, 4).map((p) => {
        const foto = p.foto_url || 'https://via.placeholder.com/300x300?text=LUMIE'
        const loc = p.localizacaoProfissional
        const nota = p.avaliacaoMedia !== null && p.avaliacaoMedia !== undefined
            ? `★ ${Number(p.avaliacaoMedia).toFixed(1).replace('.', ',')} <span class="qtd">(${p.totalAvaliacoes || 0})</span>`
            : `<span class="qtd">Sem avaliações</span>`

        return `
            <a href="profissional.html?id=${p.codProfissional}" class="sobre-prof">
                <img src="${foto}" alt="${p.nome}">
                <div class="info">
                    <strong>${p.nome}</strong>
                    <span class="esp">${p.especialidade}</span>
                    <span class="estrelas">${nota}</span>
                    ${loc ? `<span class="local">📍 ${loc.localidade}${loc.uf ? '/' + loc.uf : ''}</span>` : ''}
                </div>
            </a>
        `
    }).join('')
}

function preencherRodape(categorias) {
    const lista = document.getElementById('listaCategoriasRodape')
    if (!lista || !categorias) return
    lista.innerHTML = categorias.map((cat) => `<li><a href="index.html#catalogo">${cat.nome}</a></li>`).join('')
}


// ---------- Equipe e contato (vêm da configuração lá em cima) ----------
function renderizarEquipe() {
    const area = document.getElementById('sobreEquipe')
    if (!area || EQUIPE.length === 0) return

    area.innerHTML = `<h3>Equipe</h3>` + EQUIPE.map((pessoa) => {
        const iniciais = pessoa.nome.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('')
        return `
            <div class="membro">
                <span class="avatar">${iniciais}</span>
                <div><strong>${pessoa.nome}</strong>${pessoa.funcao ? `<small>${pessoa.funcao}</small>` : ''}</div>
            </div>
        `
    }).join('')
}

function renderizarContato() {
    const area = document.getElementById('sobreContato')
    if (!area) return

    const iconeEmail = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'
    const iconeRede = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.8" cy="7.2" r="0.6"/></svg>'

    if (CONTATO.email) {
        area.insertAdjacentHTML('beforeend', `
            <div class="sobre-card pequeno horizontal">
                <div class="sobre-icone">${iconeEmail}</div>
                <div><h3>E-mail</h3><p><a href="mailto:${CONTATO.email}">${CONTATO.email}</a></p></div>
            </div>`)
    }

    if (CONTATO.instagram) {
        area.insertAdjacentHTML('beforeend', `
            <div class="sobre-card pequeno horizontal">
                <div class="sobre-icone">${iconeRede}</div>
                <div><h3>Instagram</h3><p><a href="${CONTATO.instagram}" target="_blank" rel="noopener">@${CONTATO.instagram.replace(/\/$/, '').split('/').pop()}</a></p></div>
            </div>`)
    }
}

document.addEventListener('DOMContentLoaded', () => {
    iniciarAnimacoes()
    renderizarEquipe()
    renderizarContato()
    carregarDadosSobre()
})
