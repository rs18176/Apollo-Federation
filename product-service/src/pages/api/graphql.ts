import { ApolloServer } from "@apollo/server";
import { buildSubgraphSchema } from "@apollo/subgraph";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { readFileSync } from "fs";
import { parse } from "graphql";
import path from "path";
import { resolvers } from "../../resolvers/product";

const typeDefs = parse(readFileSync(path.join(process.cwd(), "schema.graphql"), "utf8"));

const server = new ApolloServer({
  schema: buildSubgraphSchema([{ typeDefs, resolvers }]),
});

export default startServerAndCreateNextHandler(server);