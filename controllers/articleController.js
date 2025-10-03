const _ = require('lodash');
const articleProvider = require('../providers/articleProvider');
const { log } = require('winston');

exports.getArticleById = async (req, res) => {
  try {
    console.log('===> Calling getArticleById...');
    console.log('Params: ', req.params.id);

    const article = await articleProvider.findById(req.params.id);

    if (_.isEmpty(article)) return res.success('', 'No Article found.');

    const relatedArticleIds = _.get(article, 'tags');
    let relatedArticle = null;

    if (!_.isEmpty(relatedArticleIds)) {
      relatedArticle = await articleProvider.findByIds(relatedArticleIds);
    }

    const result = {
      article,
      relatedArticle
    };

    res.success('Success.', result);
  } catch (error) {
    console.log('===> Get article by id error: ', error);
    res.fail(error);
  }
};

exports.getArticleByCategory = async (req, res) => {
  try {
    console.log('===> Calling getArticleByCategory...');
    console.log('===> query: ', req.query);
    const categoryId = req.query.categoryId.trim();
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage.trim()) || 10;

    const articles = await articleProvider.findByCategory(
      categoryId,
      page,
      perPage
    );

    if (_.isEmpty(articles)) return res.success('', 'No Articles found.');

    res.success('Success.', articles);
  } catch (error) {
    console.log('===> Get Article By Category Error: ', error);
    res.fail(error);
  }
};

exports.getArticlesByKeywords = async (req, res) => {
  try {
    console.log('===> Calling getArticlesByKeywords');
    console.log('===> query: ', req.query);

    const { keywords } = req.query;

    const splittedKeywords = keywords.split(' ');
    console.log('Keywords: ', splittedKeywords);

    const articles = await articleProvider.findByKeywords(splittedKeywords);

    if (_.isEmpty(articles)) return res.success('', 'No Articles found.');

    res.success('Success.', articles);
  } catch (error) {
    console.log('===> Get Articles By Keywords Error', error);
    res.fail(error);
  }
};
