const express = require('express');
const cors = require('cors');
const { graphqlHTTP } = require('express-graphql');
const { schema, resolvers } = require('./schema'); // <-- correct path

const app = express();
const PORT = 4000;

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: resolvers,
  graphiql: true
}));

app.get('/', (req, res) => res.send('GraphQL server is running. Visit /graphql'));

app.listen(PORT, () => console.log(`GraphQL server running at http://localhost:${PORT}/graphql`));
