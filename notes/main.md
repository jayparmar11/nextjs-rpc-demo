# Terms You need to understand
1. `query` ~ GET
      - Used when we want data, without any changes on server.
2. `mutation` ~ POST, PUT, PATCH, DELETE
      - Used when we want any changes on server data.


# Notes for next.js trpc in server & client
- We can use above way directly in nextjs, but we use react-query as its having many benefits...
- As we have app router with file based routing, we need to define trpc properly so it does conflict with our application routes.
- So that's why we are going to use `https://localhost:3000/api/trpc/...` url pattern, 
- So we define route.tsx file in `/api/trpc/[trpc]/route.tsx`, here `[trpc]` is for dynamic route which catch our trpc methods in url...

## For [react-query](https://tanstack.com/query/latest/docs/framework/react/quick-start) way:
- We need 2 providers, 
- 1st for QueryClient which we usually do in react-query setup, and
- 2nd TRPC provider, which uses our queryClient instance as well, and help use to write better react-query code with trpc.