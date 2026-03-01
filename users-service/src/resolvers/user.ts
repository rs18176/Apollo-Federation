export const resolvers = {
  Query: {
    getUser: () => ({ id: "1", name: "Rohit" }),
  },
  User: {
    __resolveReference(user: { id: string }) {
      return { id: user.id, name: "Rohit" };
    },
  },
};