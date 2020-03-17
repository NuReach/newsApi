const ArticleModel = require('../models/Article');
const ObjectId = require('mongodb').ObjectId;

exports.findByCategory = (categoryId, perPage, page) => {
    return ArticleModel.find({
            category_id: new ObjectId(categoryId)
        })
        .skip(perPage * page - perPage)
        .limit(perPage)
        .sort({
            created_at: 'desc'
        }).exec();
};