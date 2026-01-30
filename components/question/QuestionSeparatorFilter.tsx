export function QuestionSeparatorFilterCard() {
  return (
    <div className="mt-5">
      <div className="flex items-center w-full justify-start -my-1">
        <div className="flex items-center ms-0.5 duration-500">
          <button
            aria-label="Show options"
            className="flex items-center gap-1 h-6 me-1.5"
          >
            <p className="text-sm text-gray-500 font-medium">Best - Today</p>
            <div className="w-3 h-3 rotate-90">
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="#9e9e9e"
              >
                <path
                  fill="#9e9e9e"
                  fill-rule="evenodd"
                  d="M5.28 2.498a.5.5 0 0 1 .707-.033l4.047 3.687a2.5 2.5 0 0 1 0 3.696l-4.047 3.687a.5.5 0 1 1-.673-.74L9.36 9.11a1.5 1.5 0 0 0 0-2.218L5.314 3.205a.5.5 0 0 1-.033-.707Z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
