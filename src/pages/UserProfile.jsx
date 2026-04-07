import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const UserProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(response => response.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Loading Profile...</h2>;

  return (
    <div className="profile-container">
      <h1 className="profile-title">{user.name}</h1>
      <p className="profile-username">@{user.username}</p>

      <div className="profile-info">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Address:</strong> {user.address?.suite}, {user.address?.street}, {user.address?.city}</p>
        <p><strong>Company:</strong> {user.company?.name}</p>
        <p><strong>Catchphrase:</strong> <em>"{user.company?.catchPhrase}"</em></p>
      </div>

      <Link to="/" className="back-button">Back to Home</Link>
    </div>
  );
};

export default UserProfile;
