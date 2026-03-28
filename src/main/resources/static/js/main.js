const API = '/agrobigdata/api/establecimientos';
let todos = [];
let idAEliminar = null;

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
});

async function cargarDatos() {
    try {
        const res = await fetch(API);
        todos = await res.json();
        poblarFiltros();
        actualizarCards(todos);
        renderTabla(todos);
    } catch (e) {
        console.error('Error cargando datos:', e);
    }
}

function poblarFiltros() {
    const provincias = [...new Set(todos.map(e => e.provincia).filter(Boolean))].sort();
    const titulares = [...new Set(todos.map(e => e.titularCcpp).filter(Boolean))].sort();

    const selProv = document.getElementById('filtroProvincia');
    provincias.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p;
        selProv.appendChild(opt);
    });

    const selTit = document.getElementById('filtroTitular');
    titulares.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        selTit.appendChild(opt);
    });

    // Eventos de filtro
    selProv.addEventListener('change', aplicarFiltros);
    selTit.addEventListener('change', aplicarFiltros);
    document.getElementById('filtroRiesgo').addEventListener('change', aplicarFiltros);
}

function aplicarFiltros() {
    const provincia = document.getElementById('filtroProvincia').value;
    const titular = document.getElementById('filtroTitular').value;
    const riesgo = document.getElementById('filtroRiesgo').value;

    const filtrados = todos.filter(e => {
        return (!provincia || e.provincia === provincia) &&
               (!titular  || e.titularCcpp === titular) &&
               (!riesgo   || e.riesgo === riesgo);
    });

    actualizarCards(filtrados);
    renderTabla(filtrados);
}

function limpiarFiltros() {
    document.getElementById('filtroProvincia').value = '';
    document.getElementById('filtroTitular').value = '';
    document.getElementById('filtroRiesgo').value = '';
    actualizarCards(todos);
    renderTabla(todos);
}

function actualizarCards(data) {
    document.getElementById('totalEstablecimientos').textContent = data.length;
    document.getElementById('totalAlto').textContent  = data.filter(e => e.riesgo === 'ALTO').length;
    document.getElementById('totalMedio').textContent = data.filter(e => e.riesgo === 'MEDIO').length;
    document.getElementById('totalBajo').textContent  = data.filter(e => e.riesgo === 'BAJO').length;
}

function renderTabla(data) {
    const tbody = document.getElementById('tablaBody');
    document.getElementById('totalResultados').textContent = `${data.length} resultados`;

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:30px; color:#999;">No se encontraron resultados</td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(e => `
        <tr>
            <td>${e.nombreEstablecimiento || '-'}</td>
            <td>${e.titularCcpp || '-'}</td>
            <td>${e.provincia || '-'}</td>
            <td>${e.localidad || '-'}</td>
            <td><span class="badge ${e.riesgo || 'empty'}">${e.riesgo || 'S/D'}</span></td>
            <td>${e.estado || '-'}</td>
            <td>${e.areaTotalHa || '-'}</td>
            <td class="acciones">
                <button class="btn-ver"      onclick="verDetalle(${e.id})">Ver</button>
                <button class="btn-editar"   onclick="editarEstablecimiento(${e.id})">Editar</button>
                <button class="btn-eliminar" onclick="abrirModal(${e.id}, '${(e.nombreEstablecimiento || '').replace(/'/g, "\\'")}')">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

function verDetalle(id) {
    window.location.href = `detalle.html?id=${id}`;
}

function editarEstablecimiento(id) {
    window.location.href = `editar.html?id=${id}`;
}

// MODAL ELIMINAR
function abrirModal(id, nombre) {
    idAEliminar = id;
    document.getElementById('modalTexto').textContent =
        `¿Estás seguro que querés eliminar "${nombre}"? Esta acción no se puede deshacer.`;
    document.getElementById('modalEliminar').classList.add('active');
}

function cerrarModal() {
    idAEliminar = null;
    document.getElementById('modalEliminar').classList.remove('active');
}

async function confirmarEliminar() {
    if (!idAEliminar) return;
    try {
        await fetch(`${API}/${idAEliminar}`, { method: 'DELETE' });
        cerrarModal();
        cargarDatos();
    } catch (e) {
        console.error('Error eliminando:', e);
    }
}