const mongoose = require('mongoose');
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
  console.log(
    'Querying category:',
    categoryId,
    'Page:',
    page,
    'PerPage:',
    perPage
  );

  return ArticleModel.find({
    category_id: mongoose.Types.ObjectId(categoryId)
  })
    .limit(perPage)
    .skip((page - 1) * perPage)
    .select('title img_title')
    .sort({ createdAt: -1 }); // Use field name 'createdAt' as per your sample data
};

exports.findByKeywords = async keywords => {
  console.log(keywords);

  // Ensure keywords is an array
  if (!Array.isArray(keywords)) {
    keywords = [keywords];
  }

  return ArticleModel.find({
    key_word: { $in: keywords }
  }).sort({ createdAt: -1 }); // optional: newest first
};
