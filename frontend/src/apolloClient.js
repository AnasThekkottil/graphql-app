import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const httpLink = new HttpLink({
  uri: 'http://localhost:4000/graphql'
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          posts: {
            keyArgs: ['search'],
            merge(existing, incoming) {
              // simple pagination merge: incoming replaces (or could concat)
              return incoming;
            }
          }
        }
      }
    }
  })
});

export default client;
