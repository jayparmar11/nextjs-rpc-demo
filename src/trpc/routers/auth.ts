import { z } from 'zod';
import { router, publicProcedure } from '../init';

export const authRouter = router({
  login: publicProcedure
    .input(z.object({ username: z.string() }))
    .mutation(({ input }) => {
      // Simple mock: if they provide a name, they are "logged in"
      return {
        id: 'user_123',
        name: input.username,
      };
    }),
});