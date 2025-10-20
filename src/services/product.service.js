import db from '../models/index.js';

const productService = {
    getAll: async () => {
        return await db.Product.getAll;
    },

    getById: async (id) => {
        const product = await db.Product.findOne({
            where: { id: id }
        });
        return product;
    },

    add: async (productData) => {
        const product = {
            name: productData.name,
            ref: productData.ref,
            price: productData.price
        }

        const newProduct = await db.Product.create(product);

        return newProduct;
    },

    update: async (id, productData) => {
        const [nbRow] = await db.Product.update(productData, {
            where : { id },
            returning: true // uniquement en sql server et postgresql
        });
        console.log(nbRow)
        
        if(nbRow === 1) {
            return await productService.getById(id);
        }
        return null;
    },
    
    delete: async (id) => {
        const nbRowDeleted = await db.Product.destroy({
            where : { id }
        });

        return nbRowDeleted === 1;
    }
};

export default productService;