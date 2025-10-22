import db from '../models/index.js';

const productService = {
    getAll: async () => {
        return await db.Product.findAll();
    },

    getById: async (id) => {
        const product = await db.Product.findOne({
            include : [
                {
                    model: db.Category,
                    as: 'category'
                }
            ],
            where: { id: id }
        });
        return product;
    },

    add: async (data) => {
        const newEntity = {
            name: data.name,
            ref: data.ref,
            price: data.price,
            categoryId: data.categoryId
        }

        const entityCreated = await db.Product.create(newEntity);

        return entityCreated;
    },

    update: async (id, productData) => {
        const [nbRow] = await db.Product.update(productData, {
            where : { id },
            returning: true // uniquement en sql server et postgresql
        });
        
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
    },
    
};

export default productService;