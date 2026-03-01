import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { buildSubgraphSchema } from "@apollo/subgraph";
import { readFileSync } from "fs";
import path from "path";
import gql from "graphql-tag";
import { resolvers } from "../../resolvers/user";

const typeDefs = gql(readFileSync(path.join(process.cwd(), "schema.graphql"), "utf8"));

const server = new ApolloServer({
  schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
});

export default startServerAndCreateNextHandler(server);