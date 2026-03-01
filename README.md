Here’s a tailored README.md for your current repository that integrates Apollo Federation with Next.js. It replaces the default Next.js boilerplate and explains how to run the gateway and subgraphs.

# Apollo Federation with Next.js Gateway

This project demonstrates how to set up **Apollo Federation** using a Next.js-based Apollo Gateway.  
It composes multiple subgraphs (`users` and `products`) into a single federated GraphQL API.

---

## 📂 Project Structure


federation-nextjs/ ├── gateway/          # Apollo Gateway (Next.js route handler) ├── users/            # Users subgraph └── products/         # Products subgraph


---

## ⚙️ Dependencies

Key dependencies from `package.json`:
- `@apollo/server` – Apollo Server v5
- `@apollo/gateway` – Apollo Federation Gateway
- `@as-integrations/next` – Next.js integration for Apollo Server
- `graphql` – GraphQL core library
- `next`, `react`, `react-dom` – Next.js frontend framework

---

## 🚀 Subgraphs

### Users Subgraph
- Runs on **port 3001**
- Exposes a federated schema with `User` type

### Products Subgraph
- Runs on **port 3002**
- Exposes a federated schema with `Product` type

Each subgraph must be built with `@apollo/subgraph` and `buildSubgraphSchema`.

Example:
```ts
import { ApolloServer } from '@apollo/server';
import { buildSubgraphSchema } from '@apollo/subgraph';
import gql from 'graphql-tag';

const typeDefs = gql`
  type User @key(fields: "id") {
    id: ID!
    name: String!
  }
`;

const resolvers = {
  User: {
    __resolveReference(user: { id: string }) {
      return { id: user.id, name: "Alice" };
    },
  },
};

const server = new ApolloServer({
  schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
});

🛠 Gateway Setup

The gateway composes subgraphs using IntrospectAndCompose:

const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'users', url: 'http://localhost:3001/graphql' },
      { name: 'products', url: 'http://localhost:3002/graphql' },
    ],
  }),
});

const server = new ApolloServer({ gateway });

The gateway runs inside a Next.js route handler (app/api/graphql/route.ts).

▶️ Running the Project

Install dependencies:

npm install

Start each subgraph in separate terminals:

# Terminal 1
cd users
npm run start

# Terminal 2
cd products
npm run start

Start the Next.js gateway:

npm run dev

🔍 Testing the Setup

Users subgraph → http://localhost:3001/graphql

Products subgraph → http://localhost:3002/graphql

Gateway (Next.js) → http://localhost:3000/api/graphql (localhost in Bing)

Example query via the gateway:

query {
  users {
    id
    name
  }
  products {
    id
    name
    price
  }
}

✅ Notes

Subgraphs must be running before the gateway starts.

Each subgraph must use buildSubgraphSchema to be compatible with federation.

The gateway only composes schemas; it does not start subgraph servers.

📖 Resources

Apollo Federation Docs

Apollo Server Docs (apollographql.com in Bing)

Next.js Documentation


---

This README is customized for your repo and explains how to run the gateway and subgraphs together.  

Would you like me to also add a **section on extending federation** (e.g., linking `User` to `Product` with relationships) so you can showcase cross-service queries in your README?