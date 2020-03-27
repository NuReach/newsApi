const firebaseAdmin = require('../core/firebase');
const constant = require('../core/constant');
const _ = require('lodash');

exports.sendToTopic = async (req, res, next) => {
  try {
    console.log('===> req', req.body);
    const { topic, title, message } = req.body;

    if (_.isEmpty(topic) || _.isEmpty(title) || _.isEmpty(message))
      return res.fail('Fields empty');

    const notificationMessage = constant.notificationTopicBuilder(
      topic,
      title,
      message
    );

    firebaseAdmin.messaging().send(notificationMessage);

    return res.success('Notification sent success.');
  } catch (error) {
    console.log('===> Send To Topic: ', error);
    res.fail(error);
  }
};
