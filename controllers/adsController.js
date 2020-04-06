const _ = require('lodash');
const adsProvider = require('../providers/adsProvider');

exports.getAds = async (req, res) => {
    try {
        console.log('===> Calling getAds...');

        const ads = await adsProvider.getAll();

        if (_.isEmpty(ads)) return res.success('No ads found.');

        return res.success('Success.', ads);

    } catch (error) {
        console.log('===> Get ads error: ', error);
        res.fail(error);
    }
};