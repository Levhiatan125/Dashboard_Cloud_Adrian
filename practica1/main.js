const coordenada = document.getElementById("parrafo");
const enlace = document.getElementById("enlace");

const obtener = () => {
    //verificar que el navegador tenga soporte para geolocalizacion
    if (navigator.geolocation) {
        coordenada.innerHTML = "Localizando...";

        navigator.geolocation.getCurrentPosition((position) => {
            const longitud = position.coords.longitude;
            const latitud = position.coords.latitude;

            coordenada.innerText = "Longitud: " + longitud + "\nLatitud: " + latitud;
            enlace.href = "https://www.google.com/maps?q=" + latitud + "," + longitud;
            enlace.style.display = "block";

        }, (error) => {
            coordenada.innerHTML = "Lo siento, tu navegador no soporta geolocalizacion."; })
    } else {
    }
}