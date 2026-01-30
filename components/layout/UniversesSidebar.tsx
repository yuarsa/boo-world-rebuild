import Link from "next/link";
import { useEffect, useState } from "react";

interface Universe {
  id: string;
  name: string;
  slug: string;
  hashtag: string;
  soulCount: number;
}

function formatSoulCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(0)}M souls`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(0)}K souls`;
  }
  return `${count} souls`;
}

export function UniversesSidebar() {
  const [universes, setUniverses] = useState<Universe[]>([]);

  useEffect(() => {
    fetch("/api/tags")
      .then((res) => res.json())
      .then((data) => setUniverses(data))
      .catch((err) => console.error("Failed to fetch universes:", err));
  }, []);

  return (
    <div className="h-[calc(100%-1.5rem)] fixed md:static duration-500 z-10 w-64 md:w-full md:pt-6">
      <div className="shadow-[0_0_15px_rgba(0,0,0,0.1)] h-full flex flex-col rounded-3xl bg-white border border-gray-100">
        <p className="text-xl font-bold px-5 pt-5 hidden md:block">Universes</p>
        <div
          className="overflow-y-auto grow px-5 pb-5 pt-5 flex flex-col gap-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{
            maskImage:
              "linear-gradient(transparent 0%, black 20px, black calc(100% - 20px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(transparent 0%, black 20px, black calc(100% - 20px), transparent 100%)",
          }}
        >
          {universes.map((universe) => (
            <div key={universe.id} className="flex flex-col gap-2.5">
              <Link
                href={`/u/${universe.slug}`}
                className="flex flex-wrap items-center justify-between group"
              >
                <div className="group-hover:shadow-[0_0_10px_rgba(45,212,191,0.5)] bg-white border border-gray-100 font-semibold shadow-sm rounded-3xl px-3 py-1.5 text-xs w-fit leading-3 duration-300 flex justify-between">
                  {universe.hashtag}
                </div>
                <p className="ps-2.5 text-[10px] text-gray-400 duration-500 font-medium">
                  {formatSoulCount(universe.soulCount)}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
