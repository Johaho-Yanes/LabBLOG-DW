const API_URL = "http://localhost:3900/api";

const lista = document.getElementById("lista");
const btnCrear = document.getElementById("btnCrear");

async function listar() {
  try {
    const res = await fetch(`${API_URL}/listar`);
    const data = await res.json();
    lista.innerHTML = "";

    data.consulta.forEach(a => {
      // Todo tu código existente - NO CAMBIAR
      const imgUrl = a.imgUrl
        ? `http://localhost:3900/imagenes/articulos/${a.imgUrl}`
        : "";

      const li = document.createElement("li");
      li.innerHTML = `
        <div class="article-content">
          <div class="article-title">${a.titulo}</div>
          <div class="article-text">${a.contenido}</div>
          ${a.imgUrl ? `<img src="${imgUrl}" alt="Imagen de ${a.titulo}" class="imagen-articulo">` : '<p style="color: #718096; font-style: italic;"><i class="fas fa-image"></i> Sin imagen</p>'}
        </div>
        <div class="edit-section">
          <div class="form-group">
            <label><i class="fas fa-heading"></i> Título</label>
            <input type="text" id="titulo-${a._id}" value="${a.titulo}" placeholder="Nuevo título" />
          </div>
          <div class="form-group">
            <label><i class="fas fa-align-left"></i> Contenido</label>
            <input type="text" id="contenido-${a._id}" value="${a.contenido}" placeholder="Nuevo contenido" />
          </div>
          <div class="form-group">
            <label><i class="fas fa-image"></i> Imagen</label>
            <input type="file" id="file-${a._id}" accept="image/*" />
          </div>
        </div>
        <div class="article-actions">
          <button onclick="subirImagen('${a._id}')" class="btn btn-success">
            <i class="fas fa-upload"></i> Subir Imagen
          </button>
          <button onclick="actualizar('${a._id}')" class="btn btn-warning">
            <i class="fas fa-edit"></i> Actualizar
          </button>
          <button onclick="borrar('${a._id}')" class="btn btn-danger">
            <i class="fas fa-trash"></i> Borrar
          </button>
        </div>
      `;
      lista.appendChild(li);
    });

    // SOLO AGREGAR ESTA LÍNEA:
    document.getElementById('contador-articulos').textContent = `${data.consulta.length} artículo${data.consulta.length !== 1 ? 's' : ''}`;

  } catch (error) {
    console.error("Error al listar artículos:", error);
  }
}

async function crear() {
  const titulo = document.getElementById("titulo").value;
  const contenido = document.getElementById("contenido").value;

  if (!titulo || !contenido) return alert("Completa todos los campos");

  await fetch(`${API_URL}/crear`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, contenido })
  });

  document.getElementById("titulo").value = "";
  document.getElementById("contenido").value = "";
  listar();
}

async function borrar(id) {
  await fetch(`${API_URL}/borrar/${id}`, { method: "DELETE" });
  listar();
}

async function actualizar(id) {
  const titulo = document.getElementById(`titulo-${id}`).value;
  const contenido = document.getElementById(`contenido-${id}`).value;

  await fetch(`${API_URL}/actualizar/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, contenido })
  });

  listar();
}


async function subirImagen(id) {
  const fileInput = document.getElementById(`file-${id}`);
  const file = fileInput.files[0];
  if (!file) return alert("Selecciona un archivo");

  const formData = new FormData();
  formData.append("file0", file);

  const res = await fetch(`${API_URL}/subir-imagen/${id}`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  if (data.status === "success") alert("Imagen subida con éxito");
  else alert("Error al subir imagen");
}

function mostrarArticulos(articulos) {
    const lista = document.getElementById("lista-articulos");
    lista.innerHTML = "";

    articulos.forEach(articulo => {
        const item = document.createElement("div");
        item.classList.add("articulo");

        // Construir URL completa para la imagen
        const imgUrl = articulo.imgUrl 
            ? `http://localhost:3900/imagenes/articulos/${articulo.imgUrl}` 
            : "default.png"; // fallback si no hay imagen

        item.innerHTML = `
            <h3>${articulo.titulo}</h3>
            <p>${articulo.contenido}</p>
            <img src="${imgUrl}" alt="Imagen de ${articulo.titulo}" class="imagen-articulo">
            <button onclick="borrarArticulo('${articulo._id}')">Eliminar</button>
            <button onclick="editarArticulo('${articulo._id}')">Actualizar</button>
        `;

        lista.appendChild(item);
    });
}

// Event listeners
btnCrear.addEventListener("click", crear);
listar();
