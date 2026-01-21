import { Hono } from "hono";
import { serve } from "@hono/node-server";

const app = new Hono();

let users = [{ id: 1, name: "Jay" }];

app.get("/users", (c) => c.json(users));

app.post("/users", async (c) => {
  const body = await c.req.json();
  const user = { id: users.length + 1, name: body.name };
  users.push(user);
  return c.json(user, 201);
});

serve({ fetch: app.fetch, port: 3000 });
