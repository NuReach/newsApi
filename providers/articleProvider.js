const ArticleModel = require('../models/Article');
const ObjectId = require('mongodb').ObjectId;

exports.findById = id => {
  return ArticleModel.findById(id);
};

exports.findByIds = ids => {
  const objectIds = [];

  ids.map(id => {
    objectIds.push(new ObjectId(id));
  });

  return ArticleModel.find({
    _id: {
      $in: objectIds
    }
  }).select('title img_title');
};

exports.findByCategory = (categoryId, page, perPage) => {
  return ArticleModel.find({
    category_id: categoryId
  })
    .limit(perPage)
    .skip(perPage * page - perPage)
    .select('title img_title')
    .sort({
      created_at: 'desc'
    });
};

exports.findByKeywords = keywords => {
  return ArticleModel.find({
    key_word: { $in: keywords }
  });
};
