const JWTSecrect = '0242ac130003';
const NotificationTopics = {
  HOT_NEWS: 'hot-news',
  LOCAL: 'local-news',
  INTERNALTION: 'international-news',
  POLITIC: 'politic-news',
  TECHNOLOGY: 'technology-news',
  SPORT: 'sport-news',
  ENTERTAINMENT: 'entertainment-news'
};
const notificationTopicBuilder = (topic, title, message) => {
  return {
    notification: {
      title,
      body: message
    },
    topic,
    android: {
      notification: {
        click_action: 'FLUTTER_NOTIFICATION_CLICK',
        channelId: 'sbtnews-asia'
      }
    }
  };
};

module.exports = {
  JWTSecrect,
  NotificationTopics,
  notificationTopicBuilder
};
