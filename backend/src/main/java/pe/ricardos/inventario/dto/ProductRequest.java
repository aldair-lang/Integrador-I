package pe.ricardos.inventario.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/** Contrato de entrada validado para crear o actualizar productos. */
public record ProductRequest(
    @NotBlank @Size(max = 40) String sku,
    @NotBlank @Size(max = 160) String name,
    @Size(max = 1000) String description,
    Long categoryId, @Size(max = 100) String categoryName,
    Long modelId, @Size(max = 100) String modelName,
    Long materialId, @Size(max = 100) String materialName,
    Long genderId, @Size(max = 100) String genderName,
    @NotNull @DecimalMin(value = "0.00") @Digits(integer = 10, fraction = 2) BigDecimal price,
    @Min(0) int stock, @Min(0) int variantCount,
    @Pattern(regexp = "ACTIVO|INACTIVO") String state
) { }
