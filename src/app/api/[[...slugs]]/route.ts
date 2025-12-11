import { redis } from "../../../lib/radis";
import { Elysia } from "elysia";
import { nanoid } from "nanoid";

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

const app = new Elysia({ prefix: "/api" }).use(rooms);

export const GET = app.fetch;
export const POST = app.fetch;

export type App = typeof app;
