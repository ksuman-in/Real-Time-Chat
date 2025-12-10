import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

const ANIALS = [
  "wolf",
  "eagle",
  "lion",
  "tiger",
  "bear",
  "shark",
  "panther",
  "fox",
];

const STORAGE_KEY = "realtime-chat-username";

const generateUsername = () => {
  const index = Math.floor(Math.random() * ANIALS.length);
  const animal = ANIALS[index];
  const id = nanoid(5);
  return `anonymous-${animal}-${id}`;
};

export const useUsername = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUsername(stored);
        return;
      }
      const newUsername = generateUsername();
      localStorage.setItem(STORAGE_KEY, newUsername);
      setUsername(newUsername);
    };
    main();
  }, []);

  return { username };
};
