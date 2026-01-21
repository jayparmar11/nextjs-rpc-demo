import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../server/index';

const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000',
    }),
  ],
});

(async function main() {
  const createdUser = await trpc.userCreate.mutate({ name: 'user' });
  console.log("createdUser", createdUser)

  const user = await trpc.userById.query('1');
  console.log("user", user)

  const users = await trpc.userList.query()
  console.log("users", users)
})()