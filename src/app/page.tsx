"use client";
import { useUsername } from "@/hooks/useUsername";
import { useMutation } from "@tanstack/react-query";
import { client } from "../lib/client";
import { useRouter } from "next/navigation";

export default function Home() {
  const { username } = useUsername();
  const router = useRouter();
  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const response = await client.rooms.create.post();
      if (response.status === 200) {
        router.push(`/rooms/${response?.data?.roomId}`);
      }
    },
  });
  return (
    <main className="flex min-h-screen justify-center flex-col items-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-md">
          <div>
            <div className="space-y-5">
              <div className="space-y-2">
                <h1 className="text-2xl tracking-tight font-bold text-green-500">
                  {"> Private Secure Chat"}
                </h1>
                <p className="text-zinc-500 text-sm">
                  Create a secure, private chat room. No accounts, no passwords,
                  just share the room link with your friends.
                </p>
                <label className="flex items-center text-zinc-500">
                  Your Identity
                </label>

                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-sm text-zinc-400 font-mono">
                    {username}
                  </div>
                </div>
              </div>
              <button
                onClick={() => createRoom()}
                className="w-full bg-zinc-100 text-black p-3 text-sm font-bold hover:bg-zinc-50 hover:text-black transition-colors mt-2 cursor-pointer disabled:opacity-50"
              >
                CREATE SECURE ROOM
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
