import { SunIcon } from "@/assets/icons/SunIcon";
import React from "react";

export default function Loader() {
  return (
    <main className="flex flex-col justify-center min-h-dvh mx-auto space-y-2">
      {/* <div className="bg-red-400 size-8 rotate-45" />
      <div className="flex space-x-2">
        {[...Array(10)].map((i) => (
          <div
            key={i}
            className="size-8 border-16 border-solid border-transparent border-b-black"
          />
        ))}
      </div> */}
      <SunIcon className="size-24 animate-spin" />
      {/* <div className="size-20 animate-spin bg-amber-400 rounded-full" /> */}
      <h3 className="font-jakarta text-xl font-semibold">Loading...</h3>
    </main>
  );
}
