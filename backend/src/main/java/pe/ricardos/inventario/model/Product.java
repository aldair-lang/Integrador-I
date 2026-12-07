package pe.ricardos.inventario.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

/** Entidad persistente de producto. */
@Entity
@Table(name = "products", uniqueConstraints = @UniqueConstraint(name = "uk_product_sku", columnNames = "sku"))
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40) private String sku;
    @Column(nullable = false, length = 160) private String name;
    @Column(length = 1000) private String description = "";
    private Long categoryId;
    @Column(length = 100) private String categoryName = "";
    private Long modelId;
    @Column(length = 100) private String modelName = "";
    private Long materialId;
    @Column(length = 100) private String materialName = "";
    private Long genderId;
    @Column(length = 100) private String genderName = "";
    @Column(nullable = false, precision = 12, scale = 2) private BigDecimal price;
    @Column(nullable = false) private int stock;
    @Column(nullable = false) private int variantCount;
    @Column(nullable = false, length = 20) private String state = "ACTIVO";

    protected Product() { }
    public Product(String sku, String name, String description, BigDecimal price, int stock) {
        this.sku = sku; this.name = name; this.description = description; this.price = price; this.stock = stock;
    }
    public Long getId() { return id; }
    public String getSku() { return sku; } public void setSku(String sku) { this.sku = sku; }
    public String getName() { return name; } public void setName(String name) { this.name = name; }
    public String getDescription() { return description; } public void setDescription(String description) { this.description = description; }
    public Long getCategoryId() { return categoryId; } public void setCategoryId(Long v) { categoryId = v; }
    public String getCategoryName() { return categoryName; } public void setCategoryName(String v) { categoryName = v; }
    public Long getModelId() { return modelId; } public void setModelId(Long v) { modelId = v; }
    public String getModelName() { return modelName; } public void setModelName(String v) { modelName = v; }
    public Long getMaterialId() { return materialId; } public void setMaterialId(Long v) { materialId = v; }
    public String getMaterialName() { return materialName; } public void setMaterialName(String v) { materialName = v; }
    public Long getGenderId() { return genderId; } public void setGenderId(Long v) { genderId = v; }
    public String getGenderName() { return genderName; } public void setGenderName(String v) { genderName = v; }
    public BigDecimal getPrice() { return price; } public void setPrice(BigDecimal v) { price = v; }
    public int getStock() { return stock; } public void setStock(int v) { stock = v; }
    public int getVariantCount() { return variantCount; } public void setVariantCount(int v) { variantCount = v; }
    public String getState() { return state; } public void setState(String v) { state = v; }
    /** Estado de stock calculado para compatibilidad con la interfaz React. */
    @Transient public String getStatus() { return stock <= 0 ? "Agotado" : stock <= 10 ? "Stock bajo" : "Disponible"; }
}
