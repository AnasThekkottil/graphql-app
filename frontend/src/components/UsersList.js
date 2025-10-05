import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_USERS } from '../queries';

export default function UsersList() {
  const { data, loading, error } = useQuery(GET_USERS);

  if (loading) return <div className="card">Loading users...</div>;
  if (error) return <div className="card">Error loading users</div>;

  return (
    <div className="card">
      <h3>Users</h3>
      <ul>
        {data.users.map((u) => (
          <li key={u.id}><strong>{u.name}</strong> <span className="muted">{u.email}</span></li>
        ))}
      </ul>
    </div>
  );
}
