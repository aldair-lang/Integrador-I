package pe.ricardos.inventario.repository;

import pe.ricardos.inventario.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

/** DAO de productos: acceso a datos separado de las reglas de negocio. */
public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsBySkuIgnoreCase(String sku);
    Optional<Product> findBySkuIgnoreCase(String sku);
}
