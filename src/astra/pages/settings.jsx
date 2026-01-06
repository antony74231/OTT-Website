import "../pages/pages.css";

function Settings() {
  return (
    <div className="page-container">
      <h2>Account Settings</h2>

      <p>
        Customize your account preferences, privacy controls, and notification
        settings.
      </p>

      <div className="page-card">
        <h3>Profile Settings</h3>
        <ul className="page-list">
          <li>Update name, email, and personal info</li>
          <li>Change profile picture</li>
          <li>Manage connected accounts</li>
        </ul>
      </div>

      <div className="page-card">
        <h3>Privacy & Security</h3>
        <ul className="page-list">
          <li>Enable two-factor authentication</li>
          <li>Manage blocked users</li>
          <li>Review login activity</li>
          <li>Control your visibility settings</li>
        </ul>
      </div>

      <div className="page-card">
        <h3>Notification Preferences</h3>
        <ul className="page-list">
          <li>Email alerts</li>
          <li>Push notifications</li>
          <li>Promotional updates preference</li>
        </ul>
      </div>

      <div className="page-card">
        <h3>App Preferences</h3>
        <ul className="page-list">
          <li>Light / Dark mode</li>
          <li>Language settings</li>
          <li>Accessibility options</li>
        </ul>
      </div>

      <h3>Danger Zone</h3>
      <button className="delete-btn">Delete Account</button>

      <hr />
    </div>
  );
}

export default Settings;
