document.getElementById("formAdd").onsubmit = async (e) => {
    e.preventDefault();
    const data = {
        title: document.getElementById("title").value,
        price: document.getElementById("price").value,
        category: document.getElementById("category").value
    };
    const res = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (res.ok) {
        alert("Producto agregado con éxito");
        window.location.href = "index.html";
    }
};