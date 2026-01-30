export function QuestionJoinCard() {
  return (
    <div className="bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)] duration-500 px-5 py-4 rounded-3xl flex flex-col gap-y-2 group">
      <h2 className="text-2xl font-semibold text-black">Questions Community</h2>
      <p className="text-md mb-2 font-semibold text-gray-600">
        The questions community, chat, and discussion.
      </p>
      <div className="flex items-center justify-between w-full gap-4">
        <button className="bg-[#4FD1C5] shadow shadow-cyan-200 px-8 py-3 rounded-full text-center w-fit cursor-pointer hover:scale-103 active:scale-99 duration-500 text-sm font-medium text-black tracking-widestt">
          JOIN NOW
        </button>
      </div>
    </div>
  );
}
