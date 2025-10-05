import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_POST, GET_POSTS } from '../queries';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorId, setAuthorId] = useState('1'); // default author

  const [createPost, { loading, error }] = useMutation(CREATE_POST, {
    onCompleted() {
      setTitle('');
      setContent('');
    },
    update(cache, { data: { createPost } }) {
      // Simple cache update: refetch GET_POSTS queries (or merge)
      try {
        const existing = cache.readQuery({ query: GET_POSTS, variables: { page: 1, pageSize: 10 } });
        if (existing) {
          cache.writeQuery({
            query: GET_POSTS,
            variables: { page: 1, pageSize: 10 },
            data: {
              posts: {
                ...existing.posts,
                items: [createPost, ...existing.posts.items],
                total: existing.posts.total + 1
              }
            }
          });
        }
      } catch (e) {
        // ignore
      }
    }
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    await createPost({ variables: { input: { title, content, authorId } } });
  };

  return (
    <div className="card">
      <h3>Create Post</h3>
      <form onSubmit={submit}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
        <div className="row">
          <select value={authorId} onChange={e => setAuthorId(e.target.value)}>
            <option value="1">Alice</option>
            <option value="2">Bob</option>
          </select>
          <button type="submit" disabled={loading}>{loading ? 'Posting...' : 'Post'}</button>
        </div>
        {error && <div className="error">Error creating post</div>}
      </form>
    </div>
  );
}
