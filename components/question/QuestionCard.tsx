import { Heart, MessageCircle, Share2 } from "lucide-react";
import Link from "next/link";

interface QuestionCardProps {
  question: {
    id: string;
    title: string;
    createdAt: string;
    views: number;
    commentsCount: number;
    tags: string[];
  };
}

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <div className="bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)] duration-500 px-5 py-4 rounded-3xl flex flex-col gap-y-2 group">
      <div className="flex justify-between items-start">
        <button
          aria-label="View Question of the Day"
          className="text-sm hover:text-teal-400 duration-500 cursor-pointer text-start font-medium text-black"
        >
          Question of the Day
        </button>
      </div>

      <div className="opacity-100 duration-500">
        <div>
          <div className="flex flex-row items-start justify-between">
            <h1 className="text-xl font-bold text-start" dir="auto">
              {question.title
                .split(/(choose|relationship|adventures|peaceful)/gi)
                .map((part, i) => {
                  const lower = part.toLowerCase();
                  if (
                    [
                      "choose",
                      "relationship",
                      "adventures",
                      "peaceful",
                    ].includes(lower)
                  ) {
                    return (
                      <Link
                        key={i}
                        target="_blank"
                        className="group-hover:text-teal-400 duration-500"
                        href="#"
                      >
                        {part}
                      </Link>
                    );
                  }
                  return part;
                })}
            </h1>
            <p className="text-xs text-gray-400 whitespace-nowrap ms-2">
              {question.createdAt}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center gap-x-2 mt-2">
        <div
          role="button"
          tabIndex={0}
          aria-label="Like post"
          className="cursor-pointer duration-500 hover:scale-110 active:scale-99 flex items-center gap-1 group/like"
        >
          <Heart className="w-5 h-5 text-gray-400 group-hover/like:text-red-500 transition-colors" />
        </div>
        <p
          className="text-sm text-gray-500 font-medium"
          aria-label={`${question.views} Love`}
        >
          {question.views}
        </p>

        <div
          tabIndex={-1}
          aria-label="View comments"
          className="cursor-pointer duration-500 hover:scale-110 active:scale-99 ms-2 flex items-center gap-1 group/comment"
        >
          <MessageCircle className="w-5 h-5 text-gray-400 group-hover/comment:text-teal-400 transition-colors" />
        </div>
        <p
          className="text-sm text-gray-500 font-medium"
          aria-label={`${question.commentsCount} Comments`}
        >
          {question.commentsCount}
        </p>

        <div>
          <div
            role="button"
            tabIndex={0}
            aria-label="Share post"
            className="cursor-pointer duration-500 hover:scale-110 active:scale-99 ms-2 group/share"
          >
            <Share2 className="w-5 h-5 text-gray-400 group-hover/share:text-teal-400 transition-colors" />
          </div>
        </div>

        <div className="grow"></div>
        <button className="text-sm cursor-pointer duration-500 hover:text-teal-400 text-gray-400 font-medium">
          Comment
        </button>
      </div>
    </div>
  );
}
