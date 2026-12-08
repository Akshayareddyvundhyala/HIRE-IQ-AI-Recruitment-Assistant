/**
 * Notification Service
 * Mock notification API calls
 */

import { notifications } from '../data/notificationsData';

const API_DELAY = 800;

/**
 * Get all notifications
 */
export const getNotifications = (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...notifications];

      // Apply filters
      if (filters.type) {
        results = results.filter(n => n.type === filters.type);
      }
      
      if (filters.read !== undefined) {
        results = results.filter(n => n.read === filters.read);
      }

      // Sort by most recent first
      results.sort((a, b) => a.id - b.id);

      const unreadCount = results.filter(n => !n.read).length;

      resolve({
        success: true,
        data: results,
        total: results.length,
        unreadCount
      });
    }, API_DELAY);
  });
};

/**
 * Get unread notifications count
 */
export const getUnreadCount = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const unreadCount = notifications.filter(n => !n.read).length;
      
      resolve({
        success: true,
        data: { count: unreadCount }
      });
    }, 300);
  });
};

/**
 * Mark notification as read
 */
export const markAsRead = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const notification = notifications.find(n => n.id === id);
      if (notification) {
        notification.read = true;
      }
      
      resolve({
        success: true,
        message: 'Notification marked as read'
      });
    }, 400);
  });
};

/**
 * Mark all notifications as read
 */
export const markAllAsRead = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      notifications.forEach(n => n.read = true);
      
      resolve({
        success: true,
        message: 'All notifications marked as read'
      });
    }, 500);
  });
};

/**
 * Delete notification
 */
export const deleteNotification = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = notifications.findIndex(n => n.id === id);
      if (index > -1) {
        notifications.splice(index, 1);
      }
      
      resolve({
        success: true,
        message: 'Notification deleted successfully'
      });
    }, 400);
  });
};

/**
 * Create notification (for testing)
 */
export const createNotification = (notificationData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newNotification = {
        id: Date.now(),
        read: false,
        time: 'Just now',
        ...notificationData
      };
      
      notifications.unshift(newNotification);
      
      resolve({
        success: true,
        data: newNotification,
        message: 'Notification created'
      });
    }, 400);
  });
};
