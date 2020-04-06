const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ArticleSchema = new Schema(
  {
    title: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true
    },
    img_title: {
      type: String,
      required: true
    },
    key_word: {
      type: Array
    },
    body: {
      type: String,
      required: true
    },
    status: {
      type: String,
      required: true,
      default: 1
    },
    category_id: {
      type: String
    },
    tags: {
      type: Array
    }
  },
  {
    collection: 'Articles'
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Articles', ArticleSchema);
