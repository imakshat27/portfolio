"use client";

import { useEffect } from "react";
import { initPlug } from "@/lib/story/plug";
import { initStory } from "@/lib/story/story";
import { initToys } from "@/lib/story/toys";
import { initYear } from "@/lib/story/year";
import { TOOLS } from "@/lib/tools";

const tools = Object.fromEntries(TOOLS.map((t) => [t.id, [t.name, t.used, t.note ?? ""]]));
let started = false;

/**
 * Brings the page to life. The markup is static and rendered on the server;
 * from here on these scripts own it, so nothing on the page keeps React state.
 */
export default function Story({ from, days }: { from: string; days: number[] }) {
  useEffect(() => {
    if (started) return;
    started = true;
    initStory(tools);
    initToys();
    initPlug();
    initYear({ from, n: days });
  }, [from, days]);
  return null;
}
