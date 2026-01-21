# Server setup

1. Create tRPC router instance in `server/trpc.ts`
```ts
import { initTRPC } from '@trpc/server';

const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;
```



2. Use above in `server/index.ts`
```ts

import { router } from './trpc';
 
const appRouter = router({

});

```



3. Add demo method for user list
```ts
const appRouter = router({
  userList: publicProcedure
    .query(async () => {
      const users = await db.user.findMany();
      return users;
    }),
  userById: publicProcedure
    .input(z.string())
    .query(async (opts) => {
      const { input } = opts;
      const user = await db.user.findById(input);
      return user;
    }),
  userCreate: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async (opts) => {
      const { input } = opts;
      const user = await db.user.create(input);
      return user;
    })
});
```


4. Add demo methods with validation and data
```ts
const appRouter = router({
  userList: publicProcedure
    .query(async () => {
      const users = await db.user.findMany();
      return users;
    }),
  userById: publicProcedure
    .input(z.string())
    .query(async (opts) => {
      const { input } = opts;
      const user = await db.user.findById(input);
      return user;
    }),
  userCreate: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async (opts) => {
      const { input } = opts;
      const user = await db.user.create(input);
      return user;
    })
});
```


5. export the type of the router which we'll later use on the client side
```ts
export type AppRouter = typeof appRouter;
```


6. Serving the API
```ts
import { createHTTPServer } from '@trpc/server/adapters/standalone';
 
const appRouter = router({
  // ...
});
 
const server = createHTTPServer({
  router: appRouter,
});
 
server.listen(3000);
```



# Client Setup


1. Setup the tRPC Client
```ts
import { createTRPCClient, httpLink } from '@trpc/client';
import type { AppRouter } from './server';
 
const trpc = createTRPCClient<AppRouter>({
  links: [
    httpLink({
      url: 'http://localhost:3000',
    }),
  ],
});
```

2. Try out 
```ts
  console.log("userCreate", await trpc.userCreate.mutate({ name: 'user' });)

  console.log("userList", await trpc.userList.query())

  console.log("userById", await trpc.userById.query('1'))
```