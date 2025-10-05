import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_POSTS } from '../queries';

export default function PostsList() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 5;

  const { data, loading, error, refetch } = useQuery(GET_POSTS, {
    variables: { page, pageSize, search },
    fetchPolicy: 'cache-and-network'
  });

  if (loading && !data) return <div className="card">Loading posts...</div>;
  if (error) return <div className="card">Error loading posts</div>;

  const posts = data?.posts?.items || [];
  const total = data?.posts?.total || 0;
  const pages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="card">
      <div className="posts-header">
        <h3>Posts</h3>
        <div>
          <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
          <button onClick={() => { setPage(1); refetch({ page: 1, pageSize, search }); }}>Search</button>
        </div>
      </div>

      <div className="posts">
        {posts.map(p => (
          <div key={p.id} className="post">
            <h4>{p.title}</h4>
            <div className="meta">by {p.author?.name || 'Unknown'} • {new Date(p.createdAt).toLocaleString()}</div>
            <p>{p.content}</p>
          </div>
        ))}
        {posts.length === 0 && <div>No posts found</div>}
      </div>

      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>Page {page} / {pages}</span>
        <button disabled={page >= pages} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}
