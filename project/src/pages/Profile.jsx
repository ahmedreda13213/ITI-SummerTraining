import { useEffect, useState } from 'react';

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');
    const image = localStorage.getItem('image');

    if (username && email && image) {
      setProfile({ username, email, image });
    }

    setLoading(false);
  }, []);

  if (loading) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="container mt-5">
      <h2>Profile</h2>
      <div className="card p-4" style={{ maxWidth: '400px' }}>
        <img
          src={profile.image}
          alt="Profile"
          className="img-fluid rounded mb-3"
        />
        <h4>Username: {profile.username}</h4>
        <p>Email: {profile.email}</p>
      </div>
    </div>
  );
}
