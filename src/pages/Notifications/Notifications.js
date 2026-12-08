import { useState } from 'react';
import './Notifications.css';

function Notifications() {
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'application',
      title: 'New Application Received',
      message: 'Sarah Mitchell applied for Senior Full Stack Developer position',
      time: '5 minutes ago',
      read: false,
      icon: '📨'
    },
    {
      id: 2,
      type: 'interview',
      title: 'Interview Reminder',
      message: 'Interview with John Doe scheduled for today at 3:00 PM',
      time: '1 hour ago',
      read: false,
      icon: '📅'
    },
    {
      id: 3,
      type: 'update',
      title: 'Candidate Status Updated',
      message: 'Michael Johnson moved to "Shortlisted" for Product Manager role',
      time: '2 hours ago',
      read: false,
      icon: '🔄'
    },
    {
      id: 4,
      type: 'message',
      title: 'New Message',
      message: 'Emma Wilson sent you a message regarding the Frontend Developer position',
      time: '3 hours ago',
      read: true,
      icon: '💬'
    },
    {
      id: 5,
      type: 'application',
      title: 'Application Submitted',
      message: 'David Lee completed his application for Backend Developer',
      time: '5 hours ago',
      read: true,
      icon: '📨'
    },
    {
      id: 6,
      type: 'system',
      title: 'System Update',
      message: 'New features added: Bulk candidate import and enhanced analytics',
      time: '1 day ago',
      read: true,
      icon: '⚙️'
    },
    {
      id: 7,
      type: 'interview',
      title: 'Interview Completed',
      message: 'Interview with Lisa Chen has been marked as completed',
      time: '1 day ago',
      read: true,
      icon: '✅'
    },
    {
      id: 8,
      type: 'report',
      title: 'Weekly Report Available',
      message: 'Your weekly recruitment report is ready to view',
      time: '2 days ago',
      read: true,
      icon: '📊'
    },
    {
      id: 9,
      type: 'application',
      title: 'Multiple Applications',
      message: '5 new candidates applied for UX Designer position',
      time: '2 days ago',
      read: true,
      icon: '📨'
    },
    {
      id: 10,
      type: 'update',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated',
      time: '3 days ago',
      read: true,
      icon: '👤'
    },
    {
      id: 11,
      type: 'interview',
      title: 'Interview Scheduled',
      message: 'New interview scheduled with Robert Brown for tomorrow at 10:00 AM',
      time: '3 days ago',
      read: true,
      icon: '📅'
    },
    {
      id: 12,
      type: 'system',
      title: 'Maintenance Notice',
      message: 'Scheduled maintenance on Sunday from 2:00 AM to 4:00 AM',
      time: '4 days ago',
      read: true,
      icon: '🔧'
    }
  ]);

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
    }
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread') return !notif.read;
    if (filter === 'read') return notif.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const readCount = notifications.filter(n => n.read).length;

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        {/* Header */}
        <div className="notifications-header">
          <div className="header-left">
            <h1 className="notifications-title">Notifications</h1>
            <span className="notifications-count">{notifications.length} total</span>
          </div>
          <div className="header-actions">
            {unreadCount > 0 && (
              <button className="btn-mark-all" onClick={handleMarkAllAsRead}>
                Mark All as Read
              </button>
            )}
            {notifications.length > 0 && (
              <button className="btn-clear-all" onClick={handleClearAll}>
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <span className="tab-label">All</span>
            <span className="tab-badge">{notifications.length}</span>
          </button>
          <button
            className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => setFilter('unread')}
          >
            <span className="tab-label">Unread</span>
            {unreadCount > 0 && <span className="tab-badge unread">{unreadCount}</span>}
          </button>
          <button
            className={`filter-tab ${filter === 'read' ? 'active' : ''}`}
            onClick={() => setFilter('read')}
          >
            <span className="tab-label">Read</span>
            <span className="tab-badge">{readCount}</span>
          </button>
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3 className="empty-title">No notifications</h3>
              <p className="empty-message">
                {filter === 'unread' 
                  ? "You're all caught up! No unread notifications."
                  : filter === 'read'
                  ? "No read notifications found."
                  : "You don't have any notifications yet."}
              </p>
            </div>
          ) : (
            filteredNotifications.map(notif => (
              <div
                key={notif.id}
                className={`notification-card ${notif.read ? 'read' : 'unread'}`}
              >
                <div className="notification-icon-wrapper">
                  <div className={`notification-icon ${notif.type}`}>
                    {notif.icon}
                  </div>
                  {!notif.read && <div className="unread-indicator"></div>}
                </div>

                <div className="notification-content">
                  <h3 className="notification-title">{notif.title}</h3>
                  <p className="notification-message">{notif.message}</p>
                  <span className="notification-time">{notif.time}</span>
                </div>

                <div className="notification-actions">
                  {!notif.read && (
                    <button
                      className="btn-action mark-read"
                      onClick={() => handleMarkAsRead(notif.id)}
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button
                    className="btn-action delete"
                    onClick={() => handleDeleteNotification(notif.id)}
                    title="Delete notification"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
