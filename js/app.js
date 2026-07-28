const contenedorProductos = document.getElementById("contenedor-productos");
const totalProductos = document.getElementById("total-productos");
const searchInput = document.getElementById("search-input");
const selectCategoria = document.getElementById("select-categoria");

const imagenesPorCategoria = {
  laptops: [
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=500&q=80"
  ],
  perifericos: [
    "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80"
  ],
  smartphones: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80"
  ],
  monitores: [
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=500&q=80"
  ],
  almacenamiento: [
    "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=500&q=80"
  ],
  componentes: [
    "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=500&q=80"
  ],
  audio: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80"
  ],
  redes: [
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=500&q=80"
  ],
  tablets: [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=500&q=80"
  ],
  wearables: [
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=500&q=80"
  ]
};

function obtenerImagenAlusiva(prod) {
  if (prod.imagen && prod.imagen !== "") {
    return prod.imagen;
  }

  const catKey = prod.categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const listaFotos = imagenesPorCategoria[catKey];

  if (listaFotos && listaFotos.length > 0) {
    const indice = prod.id % listaFotos.length;
    return listaFotos[indice];
  }

  return "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80";
}

function renderizarProductos(lista) {
  contenedorProductos.textContent = "";

  if (lista.length === 0) {
    const mensajeVacio = document.createElement("p");
    mensajeVacio.textContent = "No se encontraron productos que coincidan con la búsqueda.";
    mensajeVacio.style.gridColumn = "1 / -1";
    mensajeVacio.style.textAlign = "center";
    mensajeVacio.style.padding = "20px";
    contenedorProductos.appendChild(mensajeVacio);
    totalProductos.textContent = "0";
    return;
  }

  lista.forEach((prod) => {
    const card = document.createElement("article");
    card.classList.add("card");

    const imgUrl = obtenerImagenAlusiva(prod);
    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = prod.nombre;
    img.classList.add("card-img");

    const body = document.createElement("div");
    body.classList.add("card-body");

    const cat = document.createElement("span");
    cat.classList.add("card-category");
    cat.textContent = `#${prod.id} - ${prod.categoria}`;

    const titulo = document.createElement("h3");
    titulo.classList.add("card-title");
    titulo.textContent = prod.nombre;

    const marca = document.createElement("p");
    marca.classList.add("card-info");
    marca.textContent = `Marca: ${prod.marca}`;

    const stock = document.createElement("p");
    stock.classList.add("card-info");
    stock.textContent = `Stock: ${prod.stock} unidades`;

    const proveedor = document.createElement("p");
    proveedor.classList.add("card-info");
    proveedor.textContent = `Proveedor: ${prod.proveedor}`;

    const fecha = document.createElement("p");
    fecha.classList.add("card-info");
    fecha.textContent = `Ingreso: ${prod.fechaIngreso}`;

    const precio = document.createElement("p");
    precio.classList.add("card-price");
    precio.textContent = `${prod.precio.toLocaleString("es-CO")}`;

    const badge = document.createElement("div");
    badge.classList.add("badge");
    if (prod.disponible && prod.stock > 0) {
      badge.textContent = "Disponible";
      badge.classList.add("badge-disponible");
    } else {
      badge.textContent = "Agotado";
      badge.classList.add("badge-agotado");
    }

    body.appendChild(cat);
    body.appendChild(titulo);
    body.appendChild(marca);
    body.appendChild(stock);
    body.appendChild(proveedor);
    body.appendChild(fecha);
    body.appendChild(precio);
    body.appendChild(badge);

    card.appendChild(img);
    card.appendChild(body);

    contenedorProductos.appendChild(card);
  });

  totalProductos.textContent = lista.length;
}
function filtrar() {
  const texto = searchInput.value.toLowerCase().trim();
  const categoriaSeleccionada = selectCategoria.value;

  const resultado = productos.filter((prod) => {
    const coincideTexto = prod.nombre.toLowerCase().includes(texto) || 
                          prod.marca.toLowerCase().includes(texto) ||
                          prod.proveedor.toLowerCase().includes(texto);
    
    const coincideCategoria = categoriaSeleccionada === "todas" || 
                             prod.categoria.toLowerCase() === categoriaSeleccionada.toLowerCase();

    return coincideTexto && coincideCategoria;
  });

  renderizarProductos(resultado);
}

searchInput.addEventListener("input", filtrar);
selectCategoria.addEventListener("change", filtrar);

document.addEventListener("DOMContentLoaded", () => {
  renderizarProductos(productos);
});