"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const rooms = [
  [
    "1582582621959-48d27397dc69",
    "Ivory bedding against a tufted linen headboard",
  ],
  ["1522771739844-6a9f6d5f14af", "Deep blue cushions and a warm bedside lamp"],
  ["1616594039964-ae9021a400a0", "Layered throws in a charcoal bedroom"],
];
export function Rooms() {
  const [index, set] = useState(0);
  return (
    <div className="room" aria-label="Bedroom inspiration">
      <Image
        src={"/rooms/" + rooms[index][0] + ".webp"}
        fill
        sizes="(max-width: 760px) 100vw, 56vw"
        preload={index === 0}
        alt={rooms[index][1]}
      />
      <div className="roomNav">
        <button
          aria-label="Previous room"
          onClick={() => set((index + rooms.length - 1) % rooms.length)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">0{index + 1} &nbsp; / &nbsp; 03</span>
        <button
          aria-label="Next room"
          onClick={() => set((index + 1) % rooms.length)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
