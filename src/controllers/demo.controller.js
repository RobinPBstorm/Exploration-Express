const demoController = {
    hello: (req,res) => {
        const name = req.query.name;
        if (name)
            res.send(`Hello ${name}`);
        else
            res.send('Hello World!');
    },

    now: (req,res) => {
        const date = new Date();
        const datefr = date.toLocaleDateString('fr-be', { dateStyle: 'full' })
 
        res.send(`Nous sommes le ${datefr}`);
    }
};

export default demoController;