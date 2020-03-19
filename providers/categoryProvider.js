const CategoryModel = require('../models/Category');

exports.getAll = () => {
    return CategoryModel.find({});
};