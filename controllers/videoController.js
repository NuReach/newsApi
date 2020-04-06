const videoProvider = require('../providers/videoProvider');

exports.getVideoSortByDate = async (req, res) => {
    try {
        console.log("===> calling getVideoSortByDate");

        const videos = await videoProvider.getAll();

        res.success('Success.', videos);
    } catch (error) {
        console.log("===> Get video sort by date error: ", error);
        res.fail(error);
    }
};