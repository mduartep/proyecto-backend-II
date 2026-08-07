export class CategoryResponseDTO {
    constructor(category) {
        // Evitamos el shadowing creando un objeto plano nuevo
        this.id = category._id || category.id;
        this.name = category.name;
        this.description = category.description || '';
    }
}