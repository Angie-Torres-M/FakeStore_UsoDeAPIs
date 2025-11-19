const gridProductos = document.getElementById("grid-productos");

function generarEstrellas(rate) {
  const estrellas = Math.round(rate);
  return "★".repeat(estrellas) + "☆".repeat(5 - estrellas);
}

function getProducts() {
  fetch("https://fakestoreapi.com/products")
    .then(response => {
      if (!response.ok) {
        throw new Error("Error en la respuesta de la API");
      }
      return response.json();
    })
    .then(products => {
      if (!gridProductos) {
        console.warn("No se encontró #grid-productos en este HTML");
        return;
      }

      gridProductos.innerHTML = "";

      products.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-lg-3";

        col.innerHTML = `
          <div class="tarjeta-producto h-100 position-relative">
            <div class="encabezado-tarjeta"></div>

            <span class="insignia-esquina">New</span>

            <div class="contenedor-imagen-producto">
              <img src="${product.image}" alt="${product.title}" class="img-fluid" />
            </div>

            <div class="card-body cuerpo-tarjeta">
              <h5 class="titulo-producto mb-1">
                ${product.title}
              </h5>
              <p class="texto-producto mb-3">
                ${product.description.substring(0, 90)}...
              </p> 
              
              <div class="rating mb-2">
                ${generarEstrellas(product.rating.rate)}
                <span class="count">(${product.rating.count})</span>
              </div>

              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="bloque-precio">
                  <span class="precio-principal">$${product.price} USD</span>
                </div>
                <span class="chip-etiqueta">
                  ${product.category}
                </span>
              </div>

              <button class="btn boton-carrito w-100 boton-agregar-carrito">
                🛒 To cart
              </button>
            </div>
          </div>
        `;

        gridProductos.appendChild(col);
      });
    })
    .catch(error => {
      console.error(error.message);
    });
}

getProducts();
