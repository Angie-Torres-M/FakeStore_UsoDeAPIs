async function getProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    console.log("Status:", response.status);

    if (!response.ok) {
      throw new Error("Error al obtener los productos");
    }

    const products = await response.json();
    console.log("Productos de Fakestore:", products);

    // Aquí después puedes pintar las cards en el DOM

  } catch (error) {
    console.log(error.message);
    // Asegúrate de tener el script de SweetAlert2 en tu HTML
    Swal.fire({
      title: "Error",
      text: "No fue posible traer la información",
      icon: "error",
    });
  }
}

// ===================================
// 3) Inclusión de fragmentos HTML
// ===================================

async function includeHTML(selector, url) {
  const host = document.querySelector(selector);
  if (!host) return; // Si no existe el contenedor, terminamos

  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) {
    console.error(`No se pudo cargar ${url}`);
    return;
  }

  host.innerHTML = await res.text();
}

// Ajustar margen del <main> según header fijo
function adjustMainOffset() {
  // header viene de header.html dentro de #site-header
  const header = document.querySelector("#site-header header");
  const main = document.querySelector("main");

  if (header && main) {
    const h = header.offsetHeight;
    main.style.marginTop = `${h}px`;
  }
}

// ==============================
// 4) Inicialización general
// ==============================
document.addEventListener("DOMContentLoaded", async () => {
  // 1) Inserta HEADER
  await includeHTML("#site-header", "./header.html");

  // 2) Inserta FOOTER
  await includeHTML("#site-footer", "./footer.html");

  // 3) Inserta sección de productos (si aplica en esa página)
  await includeHTML("#site-productos", "./productos.html");

  // 3) Inserta sección de who are we (si aplica en esa página)
  await includeHTML("#site-about", "./about.html");

  // 4) Ajusta margen del main (ya existe el header)
  adjustMainOffset();

  // 5) Recalcular en resize por si cambia la altura
  window.addEventListener("resize", adjustMainOffset);

  // 6) Llamadas de prueba
  fetchingData();  // promesa con data local
  getProducts();   // llamada real a la API Fakestore
});

