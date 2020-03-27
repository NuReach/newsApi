const JWTSecrect = '0242ac130003';
const notificationBuilder = (data, topic) => {
  return {
    data,
    topic,
    android: {
      notification: {
        click_action: 'FLUTTER_NOTIFICATION_CLICK',
        channelId: Notification_Channel.user
      }
    }
  };
};

module.exports = {
  JWTSecrect,
  notificationBuilder
};
