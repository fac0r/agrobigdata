package com.agroBigData.Agrobigdata.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "establecimientos")
public class Establecimiento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "titular_ccpp")
    private String titularCcpp;

    @Column(name = "cuit")
    private String cuit;

    @Column(name = "nombre_establecimiento")
    private String nombreEstablecimiento;

    @Column(name = "provincia")
    private String provincia;

    @Column(name = "departamento")
    private String departamento;

    @Column(name = "localidad")
    private String localidad;

    @Column(name = "latitud")
    private String latitud;

    @Column(name = "longitud")
    private String longitud;

    @Column(name = "estado")
    private String estado;

    @Column(name = "areas_protegidas")
    private String areasProtegidas;

    @Column(name = "riesgo")
    private String riesgo;

    @Column(name = "desmonte_ha")
    private String desmonteHa;

    @Column(name = "reemplazo_pastizal_ha")
    private String reemplazoPastizalHa;

    @Column(name = "espejo_agua_21_22_ha")
    private String espejoAgua2122Ha;

    @Column(name = "espejo_agua_2007_ha")
    private String espejoAgua2007Ha;

    @Column(name = "area_total_ha")
    private String areaTotalHa;

    @Column(name = "agricola_2022_ha")
    private String agricola2022Ha;

    @Column(name = "pastizal_bajos_no_sembrados_21_22_ha")
    private String pastizalBajosNoSembrados2122Ha;

    @Column(name = "monte_21_22_ha")
    private String monte2122Ha;

    @Column(name = "casco_aguadas_caminos_corrales_21_22_ha")
    private String cascoAguadasCaminosCorrales2122Ha;

    @Column(name = "agricola_2007_ha")
    private String agricola2007Ha;

    @Column(name = "pastizal_bajos_no_sembrados_2007_ha")
    private String pastizalBajosNoSembrados2007Ha;

    @Column(name = "monte_2007_ha")
    private String monte2007Ha;

    @Column(name = "casco_aguadas_caminos_corrales_2007_ha")
    private String cascoAguadasCaminosCorrales2007Ha;

    @Column(name = "imagen_satelital_2007")
    private String imagenSatelital2007;

    @Column(name = "imagen_satelital_21_22")
    private String imagenSatelital2122;

    @Column(name = "fecha_2007")
    private String fecha2007;

    @Column(name = "fecha_21_22")
    private String fecha2122;

    @Column(name = "area_soja_aprobada_21_22_ha")
    private String areaSojaAprobada2122Ha;

    @Column(name = "area_soja_total_21_22_ha")
    private String areaSojaTotal2122Ha;

    @Column(name = "area_soja_desaprobada_21_22_ha")
    private String areaSojaDesaprobada2122Ha;
}