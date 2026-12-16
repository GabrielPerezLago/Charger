const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const contentInput = document.getElementById('content')
const errorMesage = document.getElementById('error_msg')
const btn = document.getElementById('btn')


btn.addEventListener('click', async event => {
    event.preventDefault()
    const response = await window.api.save({
        name: nameInput.value,
        email: emailInput.value,
        contribution: contentInput.value
    })

    if (!response.ok) {
        errorMesage.textContent = `No se a podido guardar tu contribucion` //${response.message}`
    } else {
        window.location.href = './pages/home.page.html'
    }

    setTimeout(() => errorMesage.textContent = '', 3000)
})