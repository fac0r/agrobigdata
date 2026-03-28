package com.agroBigData.Agrobigdata.controller;

import com.agroBigData.Agrobigdata.model.Establecimiento;
import com.agroBigData.Agrobigdata.service.EstablecimientoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/establecimientos")
public class EstablecimientoController {

    private final EstablecimientoService service;

    public EstablecimientoController(EstablecimientoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Establecimiento> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Establecimiento> getById(@PathVariable Long id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Establecimiento create(@RequestBody Establecimiento establecimiento) {
        return service.save(establecimiento);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Establecimiento> update(@PathVariable Long id,
                                                  @RequestBody Establecimiento establecimiento) {
        return service.findById(id)
                .map(existing -> {
                    establecimiento.setId(id);
                    return ResponseEntity.ok(service.save(establecimiento));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return service.findById(id)
                .map(e -> {
                    service.deleteById(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}