import { gql } from '@apollo/client';

export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      email
    }
  }
`;

export const GET_POSTS = gql`
  query GetPosts($page: Int, $pageSize: Int, $search: String) {
    posts(page: $page, pageSize: $pageSize, search: $search) {
      items {
        id
        title
        content
        authorId
        createdAt
        author {
          id
          name
        }
      }
      total
      page
      pageSize
    }
  }
`;

export const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
      content
      authorId
      createdAt
      author {
        id
        name
      }
    }
  }
`;
