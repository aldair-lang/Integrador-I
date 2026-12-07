package pe.ricardos.inventario.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import pe.ricardos.inventario.dto.ProductRequest;
import pe.ricardos.inventario.exception.DuplicateResourceException;
import pe.ricardos.inventario.model.Product;
import pe.ricardos.inventario.repository.ProductRepository;
import java.math.BigDecimal;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {
    @Mock ProductRepository repository;
    @InjectMocks ProductService service;

    @Test void createRejectsDuplicateSku() {
        when(repository.existsBySkuIgnoreCase("SKU-01")).thenReturn(true);
        ProductRequest request = new ProductRequest("SKU-01", "Camisa", "", null, "", null, "", null, "", null, "", new BigDecimal("10.00"), 2, 0, "ACTIVO");
        assertThrows(DuplicateResourceException.class, () -> service.create(request));
        verify(repository, never()).save(any());
    }

    @Test void updateThrowsWhenProductDoesNotExist() {
        when(repository.findById(999L)).thenReturn(Optional.empty());
        ProductRequest request = new ProductRequest("SKU-01", "Camisa", "", null, "", null, "", null, "", null, "", new BigDecimal("10.00"), 2, 0, "ACTIVO");
        assertThrows(RuntimeException.class, () -> service.update(999L, request));
    }

    @Test void createTrimsSkuAndName() {
        when(repository.existsBySkuIgnoreCase("SKU-01")).thenReturn(false);
        when(repository.save(any(Product.class))).thenAnswer(invocation -> invocation.getArgument(0));
        ProductRequest request = new ProductRequest(" SKU-01 ", " Camisa ", "", null, "", null, "", null, "", null, "", new BigDecimal("10.00"), 2, 0, "ACTIVO");
        Product result = service.create(request);
        assertEquals("SKU-01", result.getSku());
        assertEquals("Camisa", result.getName());
    }
}
