import React from 'react';
import Nav from './components/Nav';
import PostsList from './components/PostsList';
import CreatePost from './components/CreatePost';
import UsersList from './components/UsersList';

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main className="container">
        <section className="left">
          <CreatePost />
          <PostsList />
        </section>
        <aside className="right">
          <UsersList />
        </aside>
      </main>
    </div>
  );
}
