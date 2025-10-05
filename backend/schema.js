// schema.js
const { buildSchema } = require('graphql');

const users = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' }
];

let posts = [
  { id: '1', title: 'Hello GraphQL', content: 'This is a GraphQL post', authorId: '1', createdAt: new Date().toISOString() },
  { id: '2', title: 'Another Post', content: 'Apollo Client is neat', authorId: '2', createdAt: new Date().toISOString() }
];

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    authorId: ID!
    createdAt: String!
  }

  type PostPage {
    items: [Post!]!
    total: Int!
    page: Int!
    pageSize: Int!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    posts(page: Int = 1, pageSize: Int = 10, search: String): PostPage!
    post(id: ID!): Post
  }

  input CreatePostInput {
    title: String!
    content: String!
    authorId: ID!
  }

  type Mutation {
    createPost(input: CreatePostInput!): Post!
    deletePost(id: ID!): Boolean!
  }
`);

const resolvers = {
  users: () => users,
  user: ({ id }) => users.find(u => u.id === id),
  posts: ({ page = 1, pageSize = 10, search }) => {
    let filtered = posts;
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        p => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q)
      );
    }
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize).map(p => ({
      ...p,
      author: users.find(u => u.id === p.authorId)
    }));
    return { items, total, page, pageSize };
  },
  post: ({ id }) => {
    const p = posts.find(p => p.id === id);
    if (!p) return null;
    return { ...p, author: users.find(u => u.id === p.authorId) };
  },
  createPost: ({ input }) => {
    const id = String(posts.length + 1);
    const newPost = {
      id,
      title: input.title,
      content: input.content,
      authorId: input.authorId,
      createdAt: new Date().toISOString(),
      author: users.find(u => u.id === input.authorId)
    };
    posts = [newPost, ...posts];
    return newPost;
  },
  deletePost: ({ id }) => {
    const before = posts.length;
    posts = posts.filter(p => p.id !== id);
    return posts.length < before;
  }
};

module.exports = { schema, resolvers };
