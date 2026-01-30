import Link from "next/link";
import { 
  Globe, 
  Heart, 
  MessageCircle, 
  Bell, 
  Users, 
  ClipboardList, 
  Layers
} from "lucide-react";
import { cn } from "@/lib/utils"; 
import { ReactNode } from "react";

interface NavItemProps {
  href: string;
  icon: string | ReactNode;
  label: string;
  active?: boolean;
}

const GooglePlayIcon = () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 ml-0.5" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.28 12.12L4.05 1.89C3.78 2.16 3.62 2.54 3.62 3.01V20.99C3.62 21.46 3.78 21.84 4.05 22.11L14.28 11.89V12.12Z" fill="#2196F3"/>
        <path d="M17.9 15.75L14.28 12.13V11.89L17.9 8.25L22.42 10.82C23.71 11.55 23.71 12.74 22.42 13.47L17.9 15.75Z" fill="#FFC107"/>
        <path d="M14.28 12.12L4.05 22.11C4.37 22.38 4.8 22.46 5.23 22.22L17.9 15.75L14.28 12.12Z" fill="#F44336"/>
        <path d="M14.28 11.89L17.9 8.25L5.23 1.78C4.8 1.54 4.37 1.62 4.05 1.89L14.28 11.89Z" fill="#4CAF50"/>
    </svg>
)

const AppleIcon = () => (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" className="w-4 h-4 fill-current">
        <path fill="rgb(var(--primary-color-dark))" d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"></path>
    </svg>
)

export function Sidebar() {
  return (
    <aside className="fixed top-14 left-0 bottom-0 w-64 overflow-y-scroll transition-all duration-500 ease-in-out bg-white lg:shadow-none transform py-4 flex flex-col justify-between pl-4 -translate-x-full lg:translate-x-0 z-20 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex flex-col gap-y-6">
        <nav className="flex flex-col gap-2">
          <NavItem href="/home" icon={<Globe className="w-6 h-6" />} label="Home" active />
          <NavItem href="/match" icon={<Heart className="w-6 h-6" />} label="Match" />
          <NavItem href="/messages" icon={<MessageCircle className="w-6 h-6" />} label="Messages" />
          <NavItem href="/profile" icon={<Bell className="w-6 h-6" />} label="Profile" />
          
          <div className="h-4"></div> 

          <NavItem href="/database" icon={<Users className="w-6 h-6" />} label="Personality Database" />
          <NavItem href="/tests" icon={<ClipboardList className="w-6 h-6" />} label="Personality Tests" />
          <NavItem href="/resources" icon={<Layers className="w-6 h-6" />} label="Resources" />
        </nav>
      </div>

      <div className="flex flex-col gap-6 mt-6">
        <div className="flex gap-3">
          <AppStoreButton icon={<GooglePlayIcon />} />
          <AppStoreButton icon={<AppleIcon />} />
        </div>

        <button className="cursor-pointer px-5 py-2.5 bg-white rounded-full text-sm font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 w-fit text-gray-700">
          English
        </button>

        <div className="flex flex-col gap-2 leading-relaxed text-gray-700">
          <div className="flex items-center gap-1">
            <p className="text-xs line-clamp-1 me-1">We stand for love.</p>
            <Heart className="w-3 h-3 text-teal-400 fill-teal-400" />
          </div>
          
          <div className="flex gap-x-3">
            <Link href="#" className="text-xs line-clamp-1">Terms</Link>
            <Link href="#" className="text-xs line-clamp-1">Privacy</Link>
            <Link href="#" className="text-xs line-clamp-1">FAQ</Link>
            <Link href="#" className="text-xs line-clamp-1">Safety Tips</Link>
          </div>
          
          <p className="text-xs line-clamp-1">© 2026 Boo Enterprises, Inc.</p>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ href, icon, label, active }: NavItemProps) {
  return (
    <Link 
      href={href} 
      className={cn(
        "flex items-center gap-4 px-2 py-2 rounded-xl transition-all group hover:scale-103 active:scale-99 w-fit",
        active ? "text-teal-400 font-medium" : "text-gray-900 font-medium"
      )}
    >
      <div className={cn(
        "w-6 h-6 flex items-center justify-center transition-colors",
        active ? "text-teal-400" : "text-gray-90"
      )}>
        
        {typeof icon === "string" ? (
          <div 
            className="w-full h-full bg-current" 
            style={{
              maskImage: `url(${icon})`,
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              maskSize: 'contain',
              WebkitMaskImage: `url(${icon})`,
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              WebkitMaskSize: 'contain',
            }}
          />
        ) : (
          icon
        )}
      </div>

      <span
        className={cn(
          "text-sm",
          active ? "text-teal-500 font-medium" : "text-black font-medium", "line-clamp-1 transition-opacity duration-500 ease-in-out opacity-100"
        )}
      >
        {label}
      </span>
    </Link>
  );
}

function AppStoreButton({ icon }: { icon: React.ReactNode, title?: string }) {
  return (
    <button className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-md hover:scale-105 transition-all text-gray-700 cursor-pointer">
      {icon}
    </button>
  );
}
