
// Profissionais em destaque na página inicial (os 3 primeiros da API)
async function carregarProfissionaisHome() {
    const area = document.getElementById('gridProfissionaisHome')
    if (!area) return

    try {
        const profissionais = await apiFetch('/profissionais')
        const destaque = profissionais.slice(0, 3)

        if (destaque.length === 0) {
            area.innerHTML = `<p class="vazio">Em breve novos profissionais.</p>`
            return
        }

        area.innerHTML = destaque.map((p) => {
            const foto = p.foto_url || 'https://via.placeholder.com/300x300?text=LUMIE'
            const loc = p.localizacaoProfissional
            const local = loc ? loc.localidade : ''
            const nota = p.avaliacaoMedia !== null && p.avaliacaoMedia !== undefined
                ? `<span class="estrelas">★ ${Number(p.avaliacaoMedia).toFixed(1)}${p.totalAvaliacoes ? ` <span class="qtd">(${p.totalAvaliacoes})</span>` : ''}</span>`
                : `<span class="estrelas"><span class="qtd">Sem avaliações</span></span>`

            return `
                <a href="profissional.html?id=${p.codProfissional}" class="mini-profissional">
                    <img src="${foto}" alt="${p.nome}">
                    <div>
                        <strong>${p.nome}</strong>
                        <span class="esp">${p.especialidade}</span>
                        ${nota}
                        ${local ? `<span class="local">📍 ${local}</span>` : ''}
                        <span class="preco-a-partir">A partir de R$ ${Number(p.preco_base).toFixed(2)}</span>
                    </div>
                </a>
            `
        }).join('')

    } catch (err) {
        area.innerHTML = `<p class="vazio">Não foi possível carregar os profissionais agora.</p>`
    }
}

document.addEventListener('DOMContentLoaded', carregarProfissionaisHome)
