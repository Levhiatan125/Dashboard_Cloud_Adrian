const listContainer = document.getElementById("listaProductos");
const overlay = document.getElementById("detalle");
const detailContainer = document.getElementById("detalleProducto");
const searchInput = document.getElementById("busqueda");

const fetchProducts = async (query = "") => {
    // Si hay query usa el endpoint de búsqueda, si no, el de todos los productos
    const url = query 
        ? `https://dummyjson.com/products/search?q=${query}`
        : 'https://dummyjson.com/products';
    
    try {
        const res = await fetch(url);
        const data = await res.json();
        renderList(data.products);
    } catch (err) {
        console.error("Error al obtener productos:", err);
    }
};

const showDetail = async (id) => {
    overlay.style.display = "flex";
    detailContainer.innerHTML = `<p style="padding: 20px;">Cargando detalles...</p>`;

    try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const prod = await res.json();

        detailContainer.innerHTML = `
            <button class="close-modal" onclick="closeDetail()">✕</button>
            <div class="detail-img">
                <img src="${prod.thumbnail}" alt="${prod.title}">
            </div>
            <div class="detail-info">
                <span class="category-tag">${prod.category}</span>
                <h2>${prod.title}</h2>
                <p>${prod.description}</p>
                <div class="meta">
                    <p><strong>Marca:</strong> ${prod.brand || 'N/A'}</p>
                    <p><strong>Garantía:</strong> ${prod.warrantyInformation || 'Consultar'}</p>
                    <div class="precio-grande">$${prod.price}</div>
                </div>
                <button class="btn-add">AÑADIR A LA BOLSA</button>
            </div>
        `;
    } catch (err) {
        detailContainer.innerHTML = `<p>Error al cargar el detalle.</p>`;
    }
};

const renderList = (products) => {
    listContainer.innerHTML = "";
    
    if (products.length === 0) {
        listContainer.innerHTML = `<p class="no-results">No se encontraron productos para tu búsqueda.</p>`;
        return;
    }

    products.forEach(prod => {
        const card = document.createElement("div");
        card.className = "cartaProducto";
        card.innerHTML = `
            <div class="cajaImagen"><img src="${prod.thumbnail}" loading="lazy"></div>
            <div class="info">
                <span class="stock">Stock: ${prod.stock}</span>
                <h3>${prod.title}</h3>
                <div class="precio">$${prod.price}</div>
            </div>
        `;
        card.onclick = () => showDetail(prod.id);
        listContainer.appendChild(card);
    });
};

const closeDetail = () => overlay.style.display = "none";

overlay.onclick = (e) => { 
    if(e.target === overlay) closeDetail(); 
};

let timer;
searchInput.addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => fetchProducts(e.target.value), 400);
});

fetchProducts();