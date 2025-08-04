//DOM
//Variables del Formulario  por el ID
const form = document.getElementById("crud-form");
const marcaInput = document.getElementById("mark");
const modeloInput = document.getElementById("model");
const colorInput = document.getElementById("color");
const anioInput = document.getElementById("age");
const tablaAutos = document.getElementById("table-data-autos");
const btnCancelar = document.getElementById("cancel");

let idEditando = null;

// Evento para crear y actualizar
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const marca =  marcaInput.value;
    const modelo = modeloInput.value;
    const color = colorInput.value;
    const anio = anioInput.value;

    if(idEditando){
        await db.collection('autos').doc(idEditando).update({marca, modelo, color, anio});
        idEditando = null;
        form.querySelector('button[type="submit"]').textContent = 'Guardar';
        btnCancelar.style.display = 'none';
    } else{
        await db.collection('autos').add({marca, modelo, color, anio});
    }
    form.reset();
});

// funcion para mostrar  los registros en la tabla
function mostrarDatos(){
    db.collection('autos').onSnapshot((snapshot) => {
        tablaAutos.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${data.marca}</td>
            <td>${data.modelo}</td>
            <td>${data.color}</td>
            <td>${data.anio}</td>
            <td>
            <button style="background-color:blue;" onclick="editarUsuario('${doc.id}', '${data.marca}', '${data.modelo}', '${data.color}' , '${data.anio}')"><i class="fa-solid fa-edit"></i> Editar</button>
            <button onclick="eliminarUsuario('${doc.id}')"><i class="fa-solid fa-trash"></i> Eliminar</button>
            </td>
            `;
            tablaAutos.appendChild(tr);
        });
    });
}


// llamar la funcion
mostrarDatos();

// Editar Usuarios
window.editarUsuario = (id, marca, modelo, color, anio) => {
    idEditando = id;
    marcaInput.value = marca;
    modeloInput.value = modelo;
    colorInput.value = color;
    anioInput.value = anio;
    form.querySelector('button[type="submit"]').textContent = 'Actualizar';
    btnCancelar.style.display = 'inline';
};

btnCancelar.addEventListener('click', () => {
    idEditando = null;
    form.reset();
    form.querySelector('"button[type="sumit]').textContent = 'Guardar'
    btnCancelar.style.display = 'none';
});

// Eliminar Usuario
window.eliminarUsuario = async (id) => {
    if(confirm('¿Seguro ue desas eliminar este Auto?')){
        await db.collection('autos').doc(id).delete();
    }
};