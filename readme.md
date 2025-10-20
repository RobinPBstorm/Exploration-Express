# Initialisaion du projet

```bash
npm init
```

## Ajout des dépendances
```bash
npm install express

#install en tant que dépendance dev
npm install nodemon --save-dev

# orm en js
npm install sequelize

# driver pour mssql
npm install tedious
```

Pour connecter à SQL server avec Sequelize, il faut activer tcp/ip sur notre instance.
sur C:\Windows\SysWOW64\SQLServerManager16.msc
=> options server protocole
    => activer tcp/ip

## Création du fichier central (index.js/app.js)
```js
import express from 'express';
const { PORT } = process.env;
const app = express();

// Ajout de middleware
app.use(express.json());

app.listen(PORT, (err)=> {
    ...
});
```

# Ajouter les routes
## Créer les controllers
```js
const productController = {
    getAll: async (req, res) => {
        const products = await productService.getAll();
        
        res.json(products);
    },
    ...
}
export default productController;
```

## Créer les routers

```js
const productRouter = Router();

productRouter.route('/')
    .get(productController.getAll)
    .post(productController.add);

productRouter.route('/:id')
    .get(productController.getById)
    .delete(productController.delete)
    .put(productController.update);

export default productRouter;
```

## Intégrer les routers dans le fichier central
```js
app.use('api/product',productRouter);
```

# Créer Service

# Créer Model
