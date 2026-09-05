import { useState } from 'react';
import './Notifications.css';

function Notifications() {
  const [notifications] = useState([]);

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        {/* Header */}
        <div className="notifications-header">
          <div className="header-left">
            <h1 className="notifications-title">Notifications</h1>
          </div>
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          <div className="empty-state">
            <div className="empty-icon">🔔</div>
            <h3 className="empty-title">No Notifications Yet</h3>
            <p className="empty-message">
              You'll receive notifications here when there are updates to your applications, 
              interviews, or system announcements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
