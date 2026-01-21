// import { createTRPCClient, httpBatchLink, httpLink } from '@trpc/client';
// import type { AppRouter } from '../server/index';


// const trpc = createTRPCClient<AppRouter>({
//   links: [
//     httpLink({
//       url: 'http://localhost:3000',
//     }),
// //     httpBatchLink({
// //       url: 'http://localhost:3000',
// //     }),
//   ],
// });


// (async function main() {
  // console.log("userCreate", await trpc.userCreate.mutate({ name: 'user' });)

  // console.log("userList", await trpc.userList.query())

  // console.log("userById", await trpc.userById.query('1'))
// })()