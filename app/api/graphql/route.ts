import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';
import { NextRequest } from 'next/server';

const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'users', url: 'http://localhost:3001/api/graphql' },
      { name: 'products', url: 'http://localhost:3002/api/graphql' },
    ],
  }),
});

const server = new ApolloServer({ gateway });

const handler = startServerAndCreateNextHandler(server);

export { handler as GET, handler as POST };
