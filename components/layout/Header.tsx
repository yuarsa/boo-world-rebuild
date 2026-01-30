import Link from "next/link";

export function Header() {
  return (
    <header className="fixed h-16 top-0 left-0 w-full py-5 flex items-center pe-5 ps-[1.375rem] z-30 gap-x-3 bg-white">
      <button
        aria-label="Toggle Sidebar"
        id="hamburger"
        className="h-7 w-7 cursor-pointer hover:scale-105 active:scale-99 duration-500 min-w-[28px]"
      >
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 30 30"
        >
          <path
            stroke="rgb(55, 65, 81)"
            strokeLinecap="round"
            strokeMiterlimit="10"
            strokeWidth="2"
            d="M4 7h22M4 15h22M4 23h22"
            className="transition duration-500"
          />
        </svg>
      </button>

      <Link id="booLogo" aria-label="Home" href="/">
        <p className="font-bold text-2xl hover:scale-105 active:scale-99 duration-500">
          BOO
        </p>
      </Link>

      <div className="relative grow">
        <button
          className="flex items-center gap-x-2 bg-white shadow px-3.5 py-2 rounded-3xl cursor-text w-full text-left"
          aria-label="Search Interests"
          id="searchInterests"
          type="button"
        >
          <div className="min-w-[14px]">
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="21"
              fill="none"
              className="duration-500 stroke-gray-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="m17.5 17.941-3.625-3.625m1.958-4.708a6.667 6.667 0 1 1-13.333 0 6.667 6.667 0 0 1 13.333 0Z"
              />
            </svg>
          </div>
          <span className="text-sm text-gray-500">Search</span>
        </button>
      </div>

      {/* Sign In Button */}
      <div className="hidden md:block">
        <div className="hidden sm:block">
          <button className="bg-[#4FD1C5] shadow shadow-cyan-200 px-8 py-3 rounded-full text-center w-fit cursor-pointer hover:scale-103 active:scale-99 duration-500 text-sm font-medium text-black tracking-widest">
            SIGN IN
          </button>
        </div>
      </div>
    </header>
  );
}
