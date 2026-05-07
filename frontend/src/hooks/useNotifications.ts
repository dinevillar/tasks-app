import { useEffect } from 'react';

export const useNotifications = () => {
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const sendNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/favicon.svg' // Assuming standard vite icon
      });
    }
    // Fallback or additional UI toast can be added here
  };

  return { sendNotification };
};
