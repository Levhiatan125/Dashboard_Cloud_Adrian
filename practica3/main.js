const selectusuario = document.getElementById("select-usuario")
const muroD = document.getElementById("muro")
const avatarImg = document.getElementById("avatar-img")
const nombreHeader = document.getElementById("nombre-usuario")

// Cargar los usuarios en el select
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(usuarios => {
        usuarios.forEach(usuario => {
            const opcion = `
                <option value="${usuario.id}">
                    ${usuario.name}
                </option>
            `
            selectusuario.innerHTML += opcion
        })
    })

const cargarMuro = (usuarioId) => {
    const nombreUsuario = selectusuario.options[selectusuario.selectedIndex].text

    nombreHeader.innerText = nombreUsuario
    avatarImg.src = `https://api.dicebear.com/9.x/dylan/svg?seed=${usuarioId}`
    avatarImg.style.display = "block"

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${usuarioId}`)
    .then(response => response.json())
    .then(posts => {
        muroD.innerHTML = ""
        posts.forEach(post => {
            const postHTML = `
                <div class="post">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `
            muroD.innerHTML += postHTML
        })
    })
}

selectusuario.addEventListener("change", () => {
    if (selectusuario.value !== "") {
        cargarMuro(selectusuario.value)
    }
})

