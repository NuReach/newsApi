const _ = require('lodash');
const adsProvider = require('../providers/adsProvider');

exports.getAds = async (req, res) => {
    try {
        console.log('===> Calling getAds...');

        let ids = [];

        const ads = await adsProvider.getAll();

        if (_.isEmpty(ads)) return res.success('No ads found.');

        ads.map(ad => {
            ids.push(ad._id);
        });

        //random ids
        const id = ids[Math.floor(Math.random() * ids.length)];

        const specificAds = await adsProvider.getById(id);

        return res.success('Success.', specificAds);

    } catch (error) {
        console.log('===> Get ads error: ', error);
        res.fail(error);
    }
};