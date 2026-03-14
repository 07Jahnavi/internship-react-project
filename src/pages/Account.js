import "./Account.css";

function Account() {

  return (
    <div className="account-container">

      <div className="account-header">
        <h3>Account Settings</h3>
      </div>

      <div className="profile-section">

        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
          className="profile-img"
        />

        <div className="profile-info">
          <h4>Marry Doe</h4>
          <p>Marry@Gmail.Com</p>
        </div>

      </div>

      <p className="profile-description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      <div className="divider"></div>

    </div>
  );
}

export default Account;