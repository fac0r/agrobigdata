package com.agroBigData.Agrobigdata.service;

import com.agroBigData.Agrobigdata.model.Establecimiento;
import com.agroBigData.Agrobigdata.repository.EstablecimientoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EstablecimientoService {

    private final EstablecimientoRepository repository;

    public EstablecimientoService(EstablecimientoRepository repository) {
        this.repository = repository;
    }

    public List<Establecimiento> findAll() {
        return repository.findAll();
    }

    public Optional<Establecimiento> findById(Long id) {
        return repository.findById(id);
    }

    public Establecimiento save(Establecimiento establecimiento) {
        return repository.save(establecimiento);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}