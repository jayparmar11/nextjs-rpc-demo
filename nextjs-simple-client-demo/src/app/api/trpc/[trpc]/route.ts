import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@/trpc/routers/index'; // Import the merged router

const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter, // Use the root router here
    createContext: () => ({}),
  });

export { handler as GET, handler as POST };