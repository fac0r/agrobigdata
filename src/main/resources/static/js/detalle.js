const API = '/agrobigdata/api/establecimientos';

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) cargarDetalle(id);
});

async function cargarDetalle(id) {
    try {
        const res = await fetch(`${API}/${id}`);
        const e = await res.json();

        document.getElementById('tituloDetalle').textContent = e.nombreEstablecimiento || 'Sin nombre';
        document.getElementById('btnEditar').onclick = () => window.location.href = `editar.html?id=${id}`;

        const campos = [
            'titularCcpp', 'cuit', 'provincia', 'departamento', 'localidad',
            'estado', 'riesgo', 'areasProtegidas', 'latitud', 'longitud',
            'areaTotalHa', 'agricola2022Ha', 'desmonteHa', 'reemplazoPastizalHa',
            'espejoAgua2122Ha', 'pastizalBajosNoSembrados2122Ha', 'monte2122Ha',
            'cascoAguadasCaminosCorrales2122Ha', 'imagenSatelital2122', 'fecha2122',
            'agricola2007Ha', 'espejoAgua2007Ha', 'pastizalBajosNoSembrados2007Ha',
            'monte2007Ha', 'cascoAguadasCaminosCorrales2007Ha', 'imagenSatelital2007', 'fecha2007',
            'areaSojaAprobada2122Ha', 'areaSojaTotal2122Ha', 'areaSojaDesaprobada2122Ha'
        ];

        campos.forEach(campo => {
            const el = document.getElementById(`d-${campo}`);
            if (el) el.textContent = e[campo] || '-';
        });

    } catch (err) {
        console.error('Error cargando detalle:', err);
    }
}