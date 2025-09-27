// src/pages/Profile.js
import React, { Component } from "react";

export default class Profile extends Component {
  handleLogout = () => {
    alert("User has logged out");
  };

  render() {
    const { userName } = this.props;

    return (
      <section className="panel">
        <h2>Profile</h2>
        <p>Welcome back, <strong>{userName}</strong>.</p>

        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={this.handleLogout}>
            Logout
          </button>
        </div>
      </section>
    );
  }
}
