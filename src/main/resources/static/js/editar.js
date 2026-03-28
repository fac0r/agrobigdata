const API = '/agrobigdata/api/establecimientos';
let currentId = null;

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    currentId = params.get('id');
    if (currentId) cargarDatos(currentId);
});

async function cargarDatos(id) {
    try {
        const res = await fetch(`${API}/${id}`);
        const e = await res.json();
        document.getElementById('tituloEditar').textContent = `Editando: ${e.nombreEstablecimiento || ''}`;
        const campos = [
            'titularCcpp', 'cuit', 'nombreEstablecimiento', 'provincia', 'departamento',
            'localidad', 'estado', 'areasProtegidas', 'latitud', 'longitud',
            'areaTotalHa', 'agricola2022Ha', 'desmonteHa', 'reemplazoPastizalHa',
            'espejoAgua2122Ha', 'pastizalBajosNoSembrados2122Ha', 'monte2122Ha',
            'cascoAguadasCaminosCorrales2122Ha', 'imagenSatelital2122', 'fecha2122',
            'agricola2007Ha', 'espejoAgua2007Ha', 'pastizalBajosNoSembrados2007Ha',
            'monte2007Ha', 'cascoAguadasCaminosCorrales2007Ha', 'imagenSatelital2007', 'fecha2007',
            'areaSojaAprobada2122Ha', 'areaSojaTotal2122Ha', 'areaSojaDesaprobada2122Ha'
        ];
        campos.forEach(campo => {
            const el = document.getElementById(`f-${campo}`);
            if (el) el.value = e[campo] || '';
        });
        document.getElementById('f-riesgo').value = e.riesgo || '';
    } catch (err) {
        console.error('Error cargando datos:', err);
    }
}

async function guardar() {
    const campos = [
        'titularCcpp', 'cuit', 'nombreEstablecimiento', 'provincia', 'departamento',
        'localidad', 'estado', 'areasProtegidas', 'latitud', 'longitud',
        'areaTotalHa', 'agricola2022Ha', 'desmonteHa', 'reemplazoPastizalHa',
        'espejoAgua2122Ha', 'pastizalBajosNoSembrados2122Ha', 'monte2122Ha',
        'cascoAguadasCaminosCorrales2122Ha', 'imagenSatelital2122', 'fecha2122',
        'agricola2007Ha', 'espejoAgua2007Ha', 'pastizalBajosNoSembrados2007Ha',
        'monte2007Ha', 'cascoAguadasCaminosCorrales2007Ha', 'imagenSatelital2007', 'fecha2007',
        'areaSojaAprobada2122Ha', 'areaSojaTotal2122Ha', 'areaSojaDesaprobada2122Ha'
    ];

    const body = { id: currentId };
    campos.forEach(campo => {
        const el = document.getElementById(`f-${campo}`);
        if (el) body[campo] = el.value;
    });
    body.riesgo = document.getElementById('f-riesgo').value;

    try {
        const res = await fetch(`${API}/${currentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (res.ok) {
            mostrarMensaje('✅ Cambios guardados correctamente', 'ok');
            setTimeout(() => window.location.href = `detalle.html?id=${currentId}`, 1500);
        } else {
            mostrarMensaje('❌ Error al guardar los cambios', 'error');
        }
    } catch (err) {
        mostrarMensaje('❌ Error de conexión', 'error');
    }
}

function mostrarMensaje(texto, tipo) {
    const el = document.getElementById('mensaje');
    el.textContent = texto;
    el.className = `mensaje ${tipo}`;
}