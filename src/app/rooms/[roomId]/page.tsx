"use client";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

const Page = () => {
  const { roomId } = useParams();
  const [copyStatus, setCopyStatus] = useState("Copy");
  const [timeRemaining, setTimeRemaing] = useState(51);
  const [inputMessage, setInputMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const copyLink = () => {
    const roomLink = window.location.href;
    navigator.clipboard.writeText(roomLink).then(() => {
      setCopyStatus("Copied!");
      setTimeout(() => setCopyStatus("Copy"), 2000);
    });
  };
  return (
    <main className="flex flex-col h-screen max-h-screen overflow-hidden">
      <header className="border-b border-zinc-800 p-4 flex items-center justify-between bg-zinc-800/30">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-sm text-zinc-500 uppercase"> ROOM ID</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-green-500">{roomId}</span>
              <button
                onClick={copyLink}
                className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-0.5 rounded text-zinc-400 transition-colors"
              >
                {copyStatus}
              </button>
            </div>
          </div>
          <div className="h-8 w-px bg-zinc-800" />
          <div className="flex flex-col">
            <span className="text-sm text-zinc-500 uppercase">
              Self-Destruct
            </span>
            <span
              className={`text-sm font-bold flex items-center gap-2 ${
                timeRemaining && timeRemaining <= 60
                  ? "text-red-500"
                  : "text-amber-500"
              }`}
            >
              {timeRemaining ? formatTime(timeRemaining) : "--:--"}
            </span>
          </div>
        </div>
        <button className="text-xs bg-zinc-800 hover:bg-red-500 px-3 py-1.5 rounded text-zinc-400 hover:text-white transition-all group flex items-center gap-2 disabled:opacity-50 uppercase">
          Destroy Now
        </button>
      </header>
      <div className=" flex-1 overflow-auto p-4 space-y-4 scrollbar-thin"></div>

      <div className="p-4 boder-t border-zinc-800 bg-zinc-900/30">
        <div className="flex gap-4">
          <div className="flex-1 group relative">
            <span className="absolute top-1/2 left-4 -translate-y-1/2 text-green-500 animate-pulse ">
              {">"}
            </span>
            <input
              autoFocus
              value={inputMessage}
              onKeyDown={(e) => {
                if (e.key === "Enter" && inputMessage.trim()) {
                  //TODO: Send message
                  setInputMessage("");
                  inputRef.current?.focus();
                }
              }}
              ref={inputRef}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type Message..."
              type="text"
              className="w-full bg-black border border-zinc-800 focus:border-zinc-700 focus:outline-none transition-colors placeholder:text-zinc-700 py-3 pl-8 pr-4 text-sm"
            />
          </div>
          <button className="uppercase bg-zinc-800 text-zinc-400 px-6 text-sm font-bold hover:text-zinc-200 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed">
            Send
          </button>
        </div>
      </div>
    </main>
  );
};

export default Page;
