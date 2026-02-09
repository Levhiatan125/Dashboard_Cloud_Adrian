const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

const cargarDatos = async () => {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    document.getElementById("editTitle").value = p.title;
    document.getElementById("editPrice").value = p.price;
};

document.getElementById("formEdit").onsubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: document.getElementById("editTitle").value,
            price: document.getElementById("editPrice").value
        })
    });
    if (res.ok) {
        alert("Actualizado con éxito");
        window.location.href = "index.html";
    }
};
cargarDatos();