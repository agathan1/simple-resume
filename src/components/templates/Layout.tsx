import React, { Suspense } from "react";
import { Outlet } from "react-router";
import { InteractiveGridPattern } from "../magicui/interactive-grid-pattern";
import { cn } from "@/lib/utils";
import { Marquee } from "../magicui/marquee";
import Loader from "./Loader";
import { sayHello } from "@/lib/DataDummy";

export default function Layout() {
  return (
    <>
      <main className="flex flex-col min-h-dvh max-w-[700px] mx-auto bg-[#fefefe]">
        <Suspense fallback={<Loader />}>
          {/* <Marquee className="mb-2 z-10" vertical={false} pauseOnHover={true} >
          <p>some text</p>
        </Marquee> */}
          <InteractiveGridPattern
            className={cn(
              "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]"
            )}
            width={20}
            height={20}
            squares={[80, 80]}
            squaresClassName="hover:fill-blue-500"
          />
          <section className="z-30 mb-8">
            <Marquee className="mb-2 z-10 bg-black max-sm:text-xs" vertical={false} pauseOnHover={true}>
              <p className="font-poppins text-secondary">{sayHello}</p>
            </Marquee>

            <Outlet />
          </section>
        </Suspense>
      </main>
    </>
  );
}
