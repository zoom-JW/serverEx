
const createPOST = ({ collection, field, logLabel }) => (req, res) => {
    try {
        const value = req.body?.[field];

        if (typeof value !== 'string' || !value.trim()) {
            return res.status(400).send('Bad Request');
        }

        const data = {
            id: String(Date.now()),
            [field]: value.trim(),
        };

        collection.push(data);
        console.log(logLabel, data);

        return res.status(201).json(data);
    } catch (err) {
        return res.status(500).send('Internal Server Error');
    }
};
const createSpecificHandler = {
    specificGet: (collection, field, logLabel, paramName = 'id') => (req, res) => {
        try {
            const id = req.params[paramName];
            const data = collection.find((item) => String(item.id) === String(id));

            if (!data) {
                console.log(logLabel, data);
                return res.status(404).send('Not Found');
            }

            return res.status(200).json({
                id: data.id,
                [field]: data[field],
            });
        } catch (err) {
            return res.status(500).send('Internal Server Error');
        }
    },

    specificPut: (collection, field, logLabel, paramName = 'id') => (req, res) => {
        try {
            const id = req.params[paramName];
            const value = req.body?.[field];

            if (typeof value !== 'string' || !value.trim()) {
                return res.status(400).send('Bad Request');
            }

            const index = collection.findIndex((item) => String(item.id) === String(id));
            if (index === -1) {
                return res.status(404).send('Not Found');
            }

            collection[index] = {
                ...collection[index],
                [field]: value.trim(),
            };
            console.log(logLabel, collection[index]);

            return res.status(200).json({
                id: collection[index].id,
                [field]: collection[index][field],
            });
        } catch (err) {
            return res.status(500).send('Internal Server Error');
        }
    },

    specificDelete: (collection, paramName = 'id') => (req, res) => {
        try {
            const id = req.params[paramName];
            const index = collection.findIndex((item) => String(item.id) === String(id));

            if (index === -1) {
                return res.status(404).send('Not Found');
            }

            collection.splice(index, 1);
            return res.status(204).send();
        } catch (err) {
            return res.status(500).send('Internal Server Error');
        }
    },
};


export { createPOST, createSpecificHandler }