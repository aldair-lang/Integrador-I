package pe.ricardos.inventario.service;

import com.google.common.base.Preconditions;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.ricardos.inventario.dto.ProductRequest;
import pe.ricardos.inventario.exception.DuplicateResourceException;
import pe.ricardos.inventario.exception.ResourceNotFoundException;
import pe.ricardos.inventario.model.Product;
import pe.ricardos.inventario.repository.ProductRepository;
import java.util.List;

/** Reglas de negocio para productos. La persistencia se delega al DAO. */
@Service
@Transactional
public class ProductService {
    private final ProductRepository repository;
    public ProductService(ProductRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public List<Product> findAll() { return repository.findAll(); }

    @Transactional(readOnly = true)
    public Product findById(Long id) {
        Preconditions.checkNotNull(id, "El identificador es obligatorio");
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
    }

    public Product create(ProductRequest request) {
        String sku = StringUtils.trimToEmpty(request.sku());
        if (repository.existsBySkuIgnoreCase(sku)) throw new DuplicateResourceException("Ya existe un producto con ese SKU");
        Product product = new Product(sku, StringUtils.trim(request.name()), StringUtils.trimToEmpty(request.description()), request.price(), request.stock());
        apply(product, request);
        return repository.save(product);
    }

    public Product update(Long id, ProductRequest request) {
        Product product = findById(id);
        String sku = StringUtils.trimToEmpty(request.sku());
        repository.findBySkuIgnoreCase(sku).filter(existing -> !existing.getId().equals(id)).ifPresent(existing -> { throw new DuplicateResourceException("Ya existe un producto con ese SKU"); });
        product.setSku(sku); product.setName(StringUtils.trim(request.name()));
        product.setDescription(StringUtils.trimToEmpty(request.description())); apply(product, request);
        return repository.save(product);
    }

    public void delete(Long id) { repository.delete(findById(id)); }

    private void apply(Product p, ProductRequest r) {
        p.setCategoryId(r.categoryId()); p.setCategoryName(StringUtils.trimToEmpty(r.categoryName()));
        p.setModelId(r.modelId()); p.setModelName(StringUtils.trimToEmpty(r.modelName()));
        p.setMaterialId(r.materialId()); p.setMaterialName(StringUtils.trimToEmpty(r.materialName()));
        p.setGenderId(r.genderId()); p.setGenderName(StringUtils.trimToEmpty(r.genderName()));
        p.setPrice(r.price()); p.setStock(r.stock()); p.setVariantCount(r.variantCount());
        p.setState(StringUtils.defaultIfBlank(r.state(), "ACTIVO"));
    }
}
