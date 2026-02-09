const guardarProducto = () => {
    // 1. Captura de elementos del DOM
    const tituloInput = document.getElementById('titulo');
    const precioInput = document.getElementById('precio');
    const categoriaInput = document.getElementById('categoria');
    const descripcionInput = document.getElementById('descripcion');
    const mensajeExito = document.getElementById('mensaje-exito');

    // 2. Extraer valores
    const titulo = tituloInput.value.trim();
    const precio = precioInput.value;
    const categoria = categoriaInput.value;
    const descripcion = descripcionInput.value.trim();

    // 3. Validación
    if (titulo === '' || precio === '' || descripcion === '') {
        alert('Por favor, complete todos los campos obligatorios.');
        return;
    }

    // 4. Crear el objeto para la API (usando los nombres de propiedad que DummyJSON requiere)
    const producto = {
        title: titulo,
        price: parseFloat(precio),
        category: categoria,
        description: descripcion,
        thumbnail: `https://dummyjson.com/image/400x200/008080/ffffff?text=${encodeURIComponent(titulo)}`
    };

    // 5. Envío de datos mediante Fetch
    fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    })
    .then(response => {
        if (!response.ok) throw new Error('Error en la respuesta del servidor');
        return response.json();
    })
    .then(data => {
        console.log('Respuesta del servidor:', data);

        // Mostrar el contenedor de mensaje
        mensajeExito.style.display = 'block';
        mensajeExito.style.backgroundColor = '#d4edda';
        mensajeExito.style.color = '#155724';
        
        // Inyectar el contenido corregido
        mensajeExito.innerHTML = `
            <h3 style="margin-top: 0;">Producto guardado con éxito</h3>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Título:</strong> ${data.title}</p>
            <p><strong>Precio:</strong> $${data.price}</p>
        `;

        // Limpiar los campos del formulario tras el éxito
        tituloInput.value = '';
        precioInput.value = '';
        descripcionInput.value = '';
    })
    .catch(error => {
        console.error('Error:', error);
        mensajeExito.style.display = 'block';
        mensajeExito.style.backgroundColor = '#f8d7da';
        mensajeExito.style.color = '#721c24';
        mensajeExito.innerHTML = `<p><strong>Error:</strong> No se pudo guardar el producto.</p>`;
    });
};

// 6. Event Listener para el botón
document.getElementById('agregar').addEventListener('click', guardarProducto);