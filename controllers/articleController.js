const _ = require('lodash');
const articleProvider = require('../providers/articleProvider');

exports.getArticleByCategory = async (req, res) => {
  try {
    console.log('===> Calling getArticleByCategory...');
    console.log('===> query: ', req.query);

    const categoryId = req.query.categoryId;
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.perPage) || 10;

    const articles = await articleProvider.findByCategory(
      categoryId,
      page,
      perPage
    );

    console.log('===> Query Result: ', articles);
    if (_.isEmpty(articles)) return res.error('', 'No Articles found.');

    res.success('Success.', articles);
  } catch (error) {
    console.log('===> Get Article By Category Error: ', error);
    res.fail(error);
  }
};
