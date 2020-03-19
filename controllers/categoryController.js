const categoryProvider = require('../providers/categoryProvider');

exports.getAllCategory = async (req, res) => {
    try {
        console.log("===> Calling getAllCategory...");

        const categories = await categoryProvider.getAll();

        res.success('Success.', categories);

    } catch (error) {
        console.log("===> Get all category error: ", error);
        res.fail(error);
    }
};