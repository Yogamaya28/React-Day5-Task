import React from 'react';
import { Link } from 'react-router-dom';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p className="user-handle">@{user.username}</p>
      <p>{user.email}</p>
      <Link to={`/user/${user.id}`} className="profile-link">
        View Profile
      </Link>
    </div>
  );
};

export default UserCard;
