let Latitud = 21.135303
let Longitud = -98.414602

let map = L.map('map').setView([Latitud, Longitud], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

let marker = L.marker([Latitud, Longitud]).addTo(map);
marker.bindPopup("<b>Ubicacion de mi casa</b><br>Latitud: " + Latitud + "<br>Longitud: " + Longitud).openPopup();

let perimetroCasa = [
    [21.135320, -98.414620],
    [21.135320, -98.414580],
    [21.135285, -98.414580],
    [21.135285, -98.414620]
];

let polygon = L.polygon(perimetroCasa, {color: 'blue', fillcolor: '#3388ff', fillOpacity: 0.4}).addTo(map);

poligono.on ('click', () => {
    polygon.bindPopup("Perimetro de mi casa").openPopup();
});
