package pe.ricardos.inventario.controller;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pe.ricardos.inventario.service.ProductExcelService;
import pe.ricardos.inventario.service.ProductService;

@RestController
@RequestMapping("/api/reportes")
public class ProductReportController {
    private final ProductService products;
    private final ProductExcelService excel;
    public ProductReportController(ProductService products, ProductExcelService excel) { this.products = products; this.excel = excel; }
    @GetMapping(value = "/productos.xlsx", produces = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
    public ResponseEntity<byte[]> exportProducts() {
        return ResponseEntity.ok().header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=productos-inventario.xlsx")
            .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
            .body(excel.export(products.findAll()));
    }
}
