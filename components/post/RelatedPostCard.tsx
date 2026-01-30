import Link from "next/link";
import Image from "next/image";

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  personality?: string;
  zodiac?: string;
  enneagram?: string;
  isVerified?: boolean;
}

export interface RelatedPost {
  id: string;
  title: string;
  type: string;
  author: User;
  createdAt: string;
  metrics: {
    views: number;
    comments: number;
  };
  tags: string[];
}

function VerifiedBadge() {
  return (
    <div className="inline-block w-3 ms-1 duration-500">
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 584.17 584.04"
      >
        <path
          fill="#3dd8cc"
          d="M144.66 206.86v170.23l147.43 85.12 147.42-85.12V206.86l-147.42-85.12z"
        />
        <path
          fill="#231f20"
          d="M138.66 206.86v150.37c0 6.45-.64 13.27 0 19.7.59 5.92 9.05 8.85 13.58 11.46L227.82 432c20 11.57 39.86 23.76 60.22 34.77l1 .59a6.07 6.07 0 0 0 6.06 0l50.32-29.06 79.9-46.13c5.59-3.22 11.82-6.07 17.06-9.85 4.8-3.45 3.11-12.3 3.11-17.5v-87.25c0-23.14.7-46.4 0-69.53v-1.18a6 6 0 0 0-3-5.18l-50.32-29.06-79.9-46.13c-5.59-3.22-11.18-7.18-17.07-9.85-5.43-2.46-12.24 3.41-16.79 6l-75.58 43.64c-20 11.57-40.54 22.6-60.22 34.77-.34.21-.69.39-1 .59-6.68 3.86-.65 14.23 6.06 10.36L277 137.36l18.08-10.44h-6.06l129.39 74.68 18.08 10.4-3-5.18v170.27l3-5.18-129.35 74.68L289.06 457h6.06l-129.35-74.65-18.08-10.44 3 5.18V206.86c-.03-7.72-12.03-7.73-12.03 0z"
        />
        <path
          fill="#2ababa"
          d="m46.77 433.69 97.89-56.42V206.86l-97.9-56.41-.06.11A282.82 282.82 0 0 0 9 292.07c0 51.52 37.77 141.62 37.77 141.62z"
        />
        <path
          fill="#231f20"
          d="m49.8 438.87 85.7-49.4 12.19-7a6 6 0 0 0 3-5.18V206.86a6 6 0 0 0-3-5.18L62 152.29l-12.19-7a6.07 6.07 0 0 0-8.21 2.15C16.8 192.91 1.16 244.08 3.1 296.37c.72 19.24 5 38.39 9.93 56.93 4.86 18.21 10.72 36.15 17.14 53.87 3.42 9.44 7 18.87 10.84 28.13 1.26 3 4 5.09 7.38 4.19 2.83-.74 5.44-4.39 4.19-7.38a660.54 660.54 0 0 1-25.16-71.81c-5.28-18.3-10.06-37.07-11.81-56.07-2.2-23.75.68-48.44 5.76-71.65 6.15-28 16.87-54 30.57-79.11l-8.21 2.16L129.44 205l12.19 7-3-5.18v170.45l3-5.18-85.7 49.39-12.19 7c-6.68 3.88-.65 14.25 6.06 10.39z"
        />
        <path
          fill="#83ffe7"
          d="m46.7 150.56 97.81 56.57.15-.09 147.42-85.11v-.17L292 8A284 284 0 0 0 46.76 150.45"
        />
        <path
          fill="#231f20"
          d="m43.67 155.74 85.63 49.52 12.18 7.05a6.07 6.07 0 0 0 6.06 0c16.24-9.75 32.83-19 49.24-28.43l80-46.17 18.37-10.6a6 6 0 0 0 3-5.18q0-49.8-.08-99.59V8a6.08 6.08 0 0 0-6-6c-79.59.5-156.67 33.89-211 92.18a295.74 295.74 0 0 0-39.41 53.25c-3.88 6.69 6.49 12.74 10.36 6.05C89.7 88.33 153 40.24 226.14 22.09A280.51 280.51 0 0 1 292 14l-6-6 .08 100.09v13.85l3-5.18-49.91 28.81-79.72 46c-6 3.45-12 6.81-17.94 10.36h6.06l-85.66-49.51-12.18-7C43 141.5 37 151.87 43.67 155.74z"
        />
        <path
          fill="#e9fffb"
          d="M538.9 149.59A283.92 283.92 0 0 0 293.09 8h-.91l-.09 113.77v.18L439.51 207l.15.09 99.34-57.4"
        />
        <path
          fill="#231f20"
          d="M544.08 146.56c-40-68.45-107.41-119-184.76-137A296.31 296.31 0 0 0 292.18 2a6.08 6.08 0 0 0-6 6l-.08 100.09v13.86a6 6 0 0 0 3 5.18l49.9 28.79 79.73 46c6 3.45 12 6.81 17.93 10.36a6.07 6.07 0 0 0 6.06 0l87-50.35 12.28-7.06c6.68-3.87.65-14.24-6.06-10.36l-87 50.34-12.31 7.15h6.06c-16.24-9.75-32.83-19-49.24-28.44l-80-46.16-18.37-10.6 3 5.18q0-49.8.08-99.6V8l-6 6a278.36 278.36 0 0 1 241.56 138.61c3.89 6.67 14.27.64 10.36-6.05z"
        />
        <path
          fill="#83ffe7"
          d="M539 434.44a284.36 284.36 0 0 0 0-284.75l-.06-.1-99.39 57.27V377.26l99.39 57.28z"
        />
        <path
          fill="#231f20"
          d="M544.14 437.46c40.23-69.77 50-154.88 25.92-231.86a273.87 273.87 0 0 0-26-59 6.09 6.09 0 0 0-8.2-2.15l-87.1 50.15-12.27 7.08a6 6 0 0 0-3 5.18v170.41a6.05 6.05 0 0 0 3 5.18l87.11 50.2 12.28 7.08a6.07 6.07 0 0 0 8.2-2.16l.06-.11c3.7-6.78-6.65-12.84-10.36-6l-.06.11 8.21-2.15-87.11-50.21-12.28-7.07 3 5.18V206.86l-3 5.18 87.11-50.2 12.28-7.07-8.21-2.16C573 218.14 581.24 301 559 373.69a279 279 0 0 1-25.22 57.72c-3.86 6.7 6.5 12.75 10.36 6.05z"
        />
        <path
          fill="#3dd8cc"
          d="M539 434.43 439.65 377l-.15.09-147.42 85.11.09 113.94h.91a284 284 0 0 0 245.81-141.6z"
        />
        <path
          fill="#231f20"
          d="m542 429.25-87-50.34-12.27-7.1a6 6 0 0 0-6.06 0c-16.24 9.75-32.83 19-49.24 28.43l-79.95 46.17L289.05 457a6.05 6.05 0 0 0-3 5.18l.08 99.56v14.38a6.09 6.09 0 0 0 6 6c80.44 0 158.47-33.51 213.29-92.51 14.6-15.71 28.38-33.29 38.67-52.17 3.7-6.78-6.66-12.85-10.36-6.06-17.7 32.46-44.54 61.34-74.06 83.35a277.17 277.17 0 0 1-167.54 55.39l6 6-.08-99.56V462.2l-3 5.18L345 438.56l79.73-46c6-3.45 12-6.81 17.93-10.36h-6.06l87 50.35 12.27 7.09c6.75 3.85 12.8-6.52 6.13-10.39z"
        />
        <path
          fill="#1d8b99"
          d="M46.77 433.69A283.94 283.94 0 0 0 292 576.14l.09-113.93-44.42-25.65-103-59.47-.15-.09-97.82 56.57"
        />
        <g fill="#231f20">
          <path d="M41.59 436.71C80.83 504.42 146.87 554.76 223 573.6a295.34 295.34 0 0 0 69 8.54 6.08 6.08 0 0 0 6-6l.08-99.56v-14.37a6 6 0 0 0-3-5.18L246 428.68l-74.76-43.17c-7.91-4.56-15.9-9-23.72-13.69a6 6 0 0 0-6.06 0l-85.61 49.52-12.18 7.05c-6.68 3.86-.64 14.23 6.06 10.36l85.63-49.53 12.18-7h-6.06c19.74 11.84 39.89 23 59.82 34.54l51.1 29.5 36.65 21.17-3-5.18-.05 99.51v14.38l6-6A278.38 278.38 0 0 1 52 430.66c-3.87-6.68-14.24-.65-10.36 6z" />
          <path d="M568.17 292.07C568 353.22 547.73 413.45 510 461.7A276.17 276.17 0 0 1 17 316.08a276 276 0 0 1 466.49-223 274.76 274.76 0 0 1 84.68 199c0 10.29 16 10.31 16 0a292 292 0 0 0-510-194.53 292.13 292.13 0 0 0-25.4 356.13c31.23 46.77 75.82 84.38 127.56 106.57a295.37 295.37 0 0 0 170.1 18.82c55.85-10.37 108.11-37.75 148.89-77.23 43.86-42.47 74-98.78 84.41-159a305.39 305.39 0 0 0 4.44-50.78c.03-10.29-15.97-10.3-16 .01z" />
        </g>
      </svg>
    </div>
  );
}

interface RelatedPostCardProps {
  posts: RelatedPost[];
}

export function RelatedPostCard({ posts }: RelatedPostCardProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold text-black">Related Posts</h2>

      {posts.map((post) => (
        <Link key={post.id} href={`/u/questions/${post.id}`} className="block">
          <div className="bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)] duration-500 px-5 py-4 rounded-3xl flex flex-col gap-y-2 group hover:scale-101 active:scale-99 transition-transform">
            <button
              aria-label={`View ${post.tags[0] || "Post"}`}
              className="text-sm text-primary-dark hover:text-teal-400 duration-500 cursor-pointer text-start border-none p-0"
            >
              {post.tags[0] || post.type === "question" ? "Question" : "Post"}
            </button>

            <div className="flex flex-row items-center group/profile">
              <button
                aria-label="VIEW PROFILE"
                className="h-12 w-12 relative me-3 duration-500 cursor-pointer group-hover/profile:scale-103 active:scale-99 bg-transparent border-none p-0 overflow-hidden rounded-full shrink-0"
              >
                <Image
                  alt={`Profile picture of ${post.author.name}`}
                  src={post.author.avatarUrl}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </button>

              <div className="flex flex-col gap-y-0.5 grow">
                <div className="flex items-center justify-between gap-4">
                  <button
                    aria-label=""
                    className="flex items-center cursor-pointer duration-500 group-hover/profile:scale-103 active:scale-99 bg-transparent border-none p-0"
                  >
                    <div className="text-primary-dark flex items-center text-start">
                      {post.author.name}
                      {post.author.isVerified && <VerifiedBadge />}
                    </div>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <p className="text-xs text-gray">{post.createdAt}</p>
                  </div>
                </div>

                <div className="flex flex-row flex-wrap w-fit gap-x-2">
                  {post.author.personality && (
                    <div
                      aria-label={`16 Type ${post.author.personality}`}
                      role="button"
                      tabIndex={0}
                      className="duration-500 group-hover/profile:scale-103 active:scale-99 cursor-pointer shadow-xs rounded-3xl px-2 py-1 w-fit flex items-center gap-1"
                    >
                      <Image
                        alt=""
                        src="/icons/mbti-blue.svg"
                        width={14}
                        height={14}
                      />
                      <p className="text-xs font-medium text-primary-dark">
                        {post.author.personality}
                      </p>
                    </div>
                  )}

                  {post.author.zodiac && (
                    <div
                      aria-label={`Zodiac ${post.author.zodiac}`}
                      role="button"
                      tabIndex={0}
                      className="duration-500 group-hover/profile:scale-103 active:scale-99 cursor-pointer shadow-xs rounded-3xl px-2 py-1 flex items-center gap-1"
                    >
                      <Image
                        alt=""
                        src={`/icons/horoscopes/${post.author.zodiac}.svg`}
                        width={14}
                        height={14}
                      />
                      <p className="text-xs text-primary-dark font-medium">
                        {post.author.zodiac}
                      </p>
                    </div>
                  )}

                  {post.author.enneagram && (
                    <div
                      aria-label={`Enneagram ${post.author.enneagram}`}
                      role="button"
                      tabIndex={0}
                      className="duration-500 group-hover/profile:scale-103 active:scale-99 cursor-pointer shadow-xs text-primary-dark rounded-3xl px-2 py-1 font-medium text-xs flex gap-0.5 items-center"
                    >
                      {/* Simplified enneagram display, assuming format like '2w1' */}
                      {post.author.enneagram.includes("w")
                        ? post.author.enneagram.split("w")[0]
                        : post.author.enneagram[0]}
                      <Image
                        alt=""
                        src="/icons/wing.svg"
                        width={10}
                        height={10}
                      />
                      {post.author.enneagram.includes("w")
                        ? post.author.enneagram.split("w")[1]
                        : ""}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="opacity-100 duration-500">
              <div>
                <div className="flex flex-row items-start justify-between">
                  <h3
                    className="text-primary-dark text-xl font-medium text-start"
                    dir="auto"
                  >
                    {post.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="flex flex-row items-center gap-x-2">
              <div
                aria-disabled="false"
                role="button"
                tabIndex={0}
                aria-label="Like post"
                className="cursor-pointer duration-500 hover:scale-110 active:scale-99"
              >
                <div
                  aria-hidden="true"
                  className="relative"
                  style={{ width: "20px", height: "20px" }}
                >
                  <div className="absolute" style={{ opacity: 1 }}>
                    <Image
                      alt=""
                      aria-hidden="true"
                      src="/icons/universe/gray/like.svg"
                      width={20}
                      height={20}
                    />
                  </div>
                </div>
              </div>
              <p
                className="text-sm -ms-1 text-gray font-budokan"
                aria-label={`${post.metrics.views} Love`}
              >
                {post.metrics.views}
              </p>

              <div
                aria-disabled="false"
                tabIndex={-1}
                aria-label="View comments"
                className="cursor-pointer duration-500 hover:scale-110 active:scale-99"
              >
                <div
                  aria-hidden="true"
                  className="relative"
                  style={{ width: "20px", height: "20px" }}
                >
                  <div className="absolute" style={{ opacity: 1 }}>
                    <Image
                      alt=""
                      aria-hidden="true"
                      src="/icons/universe/gray/comment.svg"
                      width={20}
                      height={20}
                    />
                  </div>
                </div>
              </div>
              <p
                className="text-sm -ms-1.5 text-gray font-budokan"
                aria-label={`${post.metrics.comments} Comments`}
              >
                {post.metrics.comments}
              </p>

              <div>
                <div
                  aria-disabled="false"
                  role="button"
                  tabIndex={0}
                  aria-label="Share post"
                  className="cursor-pointer duration-500 hover:scale-110 active:scale-99"
                >
                  <div
                    aria-hidden="true"
                    className="relative"
                    style={{ width: "20px", height: "20px" }}
                  >
                    <div className="absolute" style={{ opacity: 1 }}>
                      <Image
                        alt=""
                        aria-hidden="true"
                        src="/icons/universe/gray/share.svg"
                        width={20}
                        height={20}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grow"></div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
