
window.addEventListener('load', async event => {
    event.preventDefault()

    const exitBtn = document.getElementById('exit')
    const container = document.getElementById('cards-container')

    exitBtn.addEventListener('click', ()  => {
        window.location.href = '../index.html'
    })


    const apiResponse = await window.api.list();

    if (!apiResponse.ok) {
        const p = `¡Vaya no se han podido cargar las aportaciones ${apiResponse.message}`
        container.appendChild(p)
        return
    }



    apiResponse.data.forEach(val => {
        const card = document.createElement('article')
        card.className = 'card'
        
        const card_header = document.createElement('div')
        card_header.className = 'card-header'

        const card_header_ttl = document.createElement('h3')
        card_header_ttl.textContent = val.name

        card_header.appendChild(card_header_ttl)

        const card_header_sub = document.createElement('p') 
        card_header_sub.textContent = val.email
        card_header.appendChild(card_header_sub)

        const card_content = document.createElement('p')
        card_content.textContent = val.contribution

        const card_children = [card_header, card_content]

        card_children.forEach(child => card.appendChild(child))

        container.appendChild(card)

    });

})
