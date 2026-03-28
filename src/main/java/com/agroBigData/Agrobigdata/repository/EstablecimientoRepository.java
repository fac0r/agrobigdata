package com.agroBigData.Agrobigdata.repository;

import com.agroBigData.Agrobigdata.model.Establecimiento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EstablecimientoRepository extends JpaRepository<Establecimiento, Long> {
}