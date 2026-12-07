package pe.ricardos.inventario.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import pe.ricardos.inventario.dto.ProductRequest;
import pe.ricardos.inventario.model.Product;
import pe.ricardos.inventario.service.ProductService;
import java.util.List;

/** Controlador REST MVC para el recurso /api/productos. */
@RestController
@RequestMapping("/api/productos")
public class ProductController {
    private final ProductService service;
    public ProductController(ProductService service) { this.service = service; }
    @GetMapping public List<Product> findAll() { return service.findAll(); }
    @GetMapping("/{id}") public Product findById(@PathVariable Long id) { return service.findById(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Product create(@Valid @RequestBody ProductRequest request) { return service.create(request); }
    @PutMapping("/{id}") public Product update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) { return service.update(id, request); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { service.delete(id); }
}
