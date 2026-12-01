
// ---------- ENDEREÇO DO BACKEND ----------
// No computador: o backend roda em http://localhost:3000 e o site pode estar no Live Server (porta 5500)
// ou no próprio backend (porta 3000). Nada para configurar.
// Publicado na internet (Vercel...): coloque aqui o endereço PÚBLICO do backend, sem barra no final.
//   Exemplo: const API_URL_PRODUCAO = 'https://lumie-backend.onrender.com'
const API_URL_PRODUCAO = 'http://localhost:3000'

function descobrirApiUrl() {
    const host = window.location.hostname

    if (host === 'localhost' || host === '127.0.0.1') {
        return window.location.port === '3000' ? '' : 'http://localhost:3000'
    }

    return API_URL_PRODUCAO
}

const API_URL = descobrirApiUrl()

// Fotos enviadas pelo painel admin ficam no backend (/uploads/...): completa o endereço delas.
// Links de internet (Unsplash etc.) passam direto, sem mudança.
function urlImagem(url) {
    if (url && url.startsWith('/uploads/')) return `${API_URL}${url}`
    return url
}

async function apiFetch(rota, opcoes = {}) {
    const token = localStorage.getItem('token')

    const headers = {
        'Content-Type': 'application/json',
        ...(opcoes.headers || {})
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }

    const resposta = await fetch(`${API_URL}${rota}`, { ...opcoes, headers })

    if (resposta.status === 401 && token) {
        localStorage.removeItem('token')
        localStorage.removeItem('usuario')
    }

    const dados = await resposta.json().catch(() => ({}))

    if (!resposta.ok) {
        throw new Error(dados.erro || 'Ocorreu um erro na requisição.')
    }

    return dados
}
