const tagProvider = require('../providers/tagProvider');

exports.createTag = async (req, res) => {
    try {
        console.log("===> Creating new tag...");
        console.log("===> Body: ", req.body);

        const request = {
            title: req.body.title
        };

        const newTag = await tagProvider.create(request);

        res.success(newTag);
    } catch (error) {
        console.log('===> Create Tag Error: ', error);
        res.fail(error);
    }
};