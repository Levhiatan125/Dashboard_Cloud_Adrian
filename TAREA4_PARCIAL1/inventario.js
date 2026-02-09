// URL del endpoint de la API que devuelve la información de los equipos
const URL_API = "https://sistemadeprestamos.grupoctic.com/apiEquipos.php";

// Referencia al contenedor HTML donde se mostrarán las tarjetas de los equipos
const contenedor = document.getElementById("contenedor-equipos");

// Realiza la petición HTTP a la API
fetch(URL_API)
    // Convierte la respuesta a formato JSON
    .then(response => response.json())
    .then(data => {
        // Muestra en consola los datos recibidos desde la API
        console.log("Datos recibidos:", data);

        // Limpia el contenido previo del contenedor
        contenedor.innerHTML = "";

        // Recorre cada equipo recibido desde la API
        data.forEach(equipo => {

            // Determina la imagen a mostrar:
            // si existe una ruta de imagen válida se usa esa,
            // de lo contrario se muestra una imagen genérica
            const imagen = equipo.ruta_imagen && equipo.ruta_imagen !== ""
                ? equipo.ruta_imagen
                : "https://via.placeholder.com/300x200?text=Equipo";

            // Estructura HTML de la tarjeta del equipo
            const tarjeta = `
                <div class="card">
                    <img src="${imagen}" alt="${equipo.nombre}">
                    <div class="card-body">
                        <h2>${equipo.nombre}</h2>
                        <p class="descripcion">
                            ${equipo.descripcion || "Sin descripción"}
                        </p>
                        <p class="cantidad">
                            Disponibles: <strong>${equipo.cantidad_disponible}</strong>
                        </p>
                    </div>
                </div>
            `;

            // Agrega la tarjeta al contenedor
            contenedor.innerHTML += tarjeta;
        });
    })
    .catch(error => {
        // Muestra el error en consola si falla la petición
        console.error("Error al consumir la API:", error);

        // Mensaje de error visible para el usuario
        contenedor.innerHTML = "<p>Error al cargar los equipos</p>";
    });
