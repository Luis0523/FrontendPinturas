// Array de productos (puedes modificar los productos según sea necesario)
// Cada objeto representa un producto con sus propiedades básicas.
// Más adelante puedes obtener estos datos desde un API en lugar de hardcodearlos.
const productos = [
    {
        nombre: "Ultra-Premium Interior Satin Paint",
        precio: 53.99,
        marca: "PaintCo",
        imagen: "https://mobileimages.lowes.com/productimages/d75c3030-d2b4-4def-a052-4dfce3150a4d/00352953.jpg?size=pdhz",
        descripcion: "Pintura premium para interiores.",
        disponible: true,
        descuento: -10,
    },
    {
        nombre: "Exterior Gloss Enamel",
        precio: 64.99,
        marca: "Marca A",
        imagen: "https://www.behr.ca/binaries/content/gallery/canadaconsumer-en/products/product-can-images-2021/exterior-paint-and-primer/premium-plus/5050_01_ce_web.png",
        descripcion: "Pintura de esmalte para exteriores.",
        disponible: true,
        descuento: 0,
    },
    {
        nombre: "Pro-Grade Angled Brush",
        precio: 12.99,
        marca: "Marca B",
        imagen: "https://i.ebayimg.com/images/g/SyEAAOSwqLJnIgSc/s-l1600.jpg",
        descripcion: "Brocha profesional de 2.5 pulgadas.",
        disponible: false,
        descuento: 0,
    },
    {
        nombre: "High-Density Foam Roller",
        precio: 6.74,
        marca: "Marca C",
        imagen: "https://www.designerstencils.com/cdn/shop/products/T7602_7bf888aa-9a0d-4772-9b13-0fac9d512d4f_1024x1024.jpg?v=1627553835",
        descripcion: "Rodillo de espuma de alta densidad de 9 pulgadas.",
        disponible: true,
        descuento: -25,
    },
];

// Seleccionamos el contenedor donde se mostrarán las tarjetas de productos
const gridProductos = document.querySelector('.grid-productos');

// Renderizado de tarjetas (por cada producto creamos un elemento HTML)
// Aquí es un buen lugar para:
// - Añadir event listeners (ej. Añadir al carrito)
// - Aplicar filtros antes de renderizar
// - Reemplazar por template engines o frameworks si el proyecto crece
productos.forEach(producto => {
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('tarjeta-producto');

    tarjeta.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h4>${producto.nombre}</h4>
        <p>${producto.descripcion}</p>
        <div class="precio">
            Q${producto.precio.toFixed(2)}
            ${producto.descuento ? `<span class="descuento">-${producto.descuento}%</span>` : ''}
        </div>
        <button ${!producto.disponible ? 'disabled' : ''}>
            ${producto.disponible ? 'Añadir al Carrito' : 'Agotado'}
        </button>
        <button>Ver Detalles</button>
    `;

    // Aquí podrías añadir: tarjeta.querySelector('button').addEventListener('click', ...)

    gridProductos.appendChild(tarjeta);
});
