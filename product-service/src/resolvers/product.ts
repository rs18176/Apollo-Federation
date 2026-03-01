export const resolvers = {
  Query: {
    getProduct: () => ({ id: "1", name: "abc" }),
  },
  User: {
    __resolveReference(product: { id: string }) {
      return { id: product.id, name: "abc" };
    },
  },
};
