export class ProductDTO {
    id;
    name;
    ref;
    price;

    constructor(data){
        this.id = data.id;
        this.name = data.name;
        this.ref = data.ref;
        this.price = ABSTRACT.price;
    }
}
export class ProductListItemDTO {
    id;
    name;

    constructor(data){
        this.id = data.id;
        this.name = data.name;
    }
}