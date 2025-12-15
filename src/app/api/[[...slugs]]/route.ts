import { redis } from "../../../lib/radis";
import { Elysia } from "elysia";
import { nanoid } from "nanoid";
import { authMiddleware } from "./auth";
import z from "zod";

const ROOM_TTL_SECONDS = 600; // 10 minutes

const rooms = new Elysia({ prefix: "/rooms" }).post("create", async () => {
  const roomId = nanoid(16);
  await redis.hset(`meta:${roomId}`, {
    connected: [],
    createdAt: Date.now(),
  });

  // Set a TTL of 10 minutes
  await redis.expire(`meta:${roomId}`, ROOM_TTL_SECONDS);

  return { roomId };
});

const messages = new Elysia({ prefix: "/messages" }).use(authMiddleware).post(
  "/",
  async ({ body, auth }) => {
    const { sender, text } = body;
    const { roomId } = auth;

    const exists = await redis.exists(`meta:${roomId}`);
    if (!exists) {
      return { error: "Room does not exist" };
    }
  },
  {
    query: z.object({ roomId: z.string() }),
    body: z.object({
      sender: z.string().max(100),
      text: z.string().max(1000),
    }),
  }
);
const app = new Elysia({ prefix: "/api" }).use(rooms);

export const GET = app.fetch;
export const POST = app.fetch;

export type App = typeof app;
