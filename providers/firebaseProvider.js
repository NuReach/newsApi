const firebaseAdmin = require('../core/firebase');
const constant = require('../core/constant');

exports.sendToTopic = (req, res, next) => {
  const { topic, payload } = req;

  const message = constant.notificationBuilder(payload, topic);

  firebaseAdmin.messaging().send(message);
};
