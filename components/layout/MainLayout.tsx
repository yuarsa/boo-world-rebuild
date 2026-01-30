import { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { UniversesSidebar } from "./UniversesSidebar";
import { RelatedPostCard, RelatedPost } from "../post/RelatedPostCard";

interface MainLayoutProps {
  children: ReactNode;
  relatedPosts?: RelatedPost[];
}

export function MainLayout({ children, relatedPosts }: MainLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <div className="flex flex-1 pt-14">
        <Sidebar />
        <main className="flex-1 w-full lg:ml-64 transition-all duration-500 ease-in-out">
          <div className="grid grid-cols-12 h-[calc(100vh-3.5rem)]">
            <div className="hidden md:block col-span-3 h-full overflow-hidden pl-5 py-0">
              <UniversesSidebar />
            </div>
            <div className="col-span-12 md:col-span-6 overflow-y-auto h-full p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>
            <div className="hidden xl:block col-span-3 h-full overflow-hidden p-5">
              <RelatedPostCard posts={relatedPosts || []} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
