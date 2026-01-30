import { GetStaticProps, GetStaticPaths } from "next";
import Head from "next/head";
import { useEffect, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { RelatedPost } from "@/components/post/RelatedPostCard";
import { relatedPostsMockData } from "@/constants/post.constant";

interface QuestionPageProps {
  slug: string;
  relatedPosts: RelatedPost[];
}

import { QuestionCard } from "@/components/question/QuestionCard";
import { QuestionJoinCard } from "@/components/question/QuestionJoinCard";
import { questionMockData } from "@/constants/question.constant";
import { QuestionSeparatorFilterCard } from "../../components/question/QuestionSeparatorFilter";
import { QuestionCommentCard } from "../../components/question/QuestionCommentCard";

export default function QuestionPage({
  slug,
  relatedPosts,
}: QuestionPageProps) {
  const [comments, setComments] = useState<
    {
      id: string;
      content: string;
      author: {
        id: string;
        name: string;
        avatarUrl: string;
        personality: string;
        zodiac: string;
        enneagram?: string;
        isVerified?: boolean;
      };
      createdAt: string;
      likes: number;
      replies: number;
      awards?: number;
      gifUrl?: string;
    }[]
  >([]);

  useEffect(() => {
    fetch(`/api/questions/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.comments) {
          setComments(data.comments);
        }
      });
  }, [slug]);

  return (
    <>
      <Head>
        <title>Question | Boo</title>
        <meta name="description" content="Question detail page" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <MainLayout relatedPosts={relatedPosts}>
        <div className="flex justify-between items-center gap-4 mt-2">
          <button
            aria-label="Back"
            className="shadow rounded-full h-8 w-8 p-1.5 rotate-180 hover:scale-110 active:scale-99 duration-500"
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="rgb(var(--primary-color-dark))"
            >
              <path
                fill="rgb(var(--primary-color-dark))"
                fillRule="evenodd"
                d="M5.28 2.498a.5.5 0 0 1 .707-.033l4.047 3.687a2.5 2.5 0 0 1 0 3.696l-4.047 3.687a.5.5 0 1 1-.673-.74L9.36 9.11a1.5 1.5 0 0 0 0-2.218L5.314 3.205a.5.5 0 0 1-.033-.707Z"
                clipRule="evenodd"
              ></path>
            </svg>
          </button>
          <div className="flex flex-wrap gap-2 items-center justify-center">
            <a href="/questions">
              <div
                tabIndex={0}
                className="bg-teal-400 shadow-teal-200/50 text-black shadow-sm rounded-3xl px-2.5 py-1.5 text-xs cursor-pointer w-fit leading-3 font-medium"
              >
                #questions
              </div>
            </a>
          </div>
          <div className="shadow rounded-full h-8 w-8 p-1.5 rotate-180 duration-500 invisible">
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="rgb(var(--primary-color-dark))"
            >
              <path
                fill="rgb(var(--primary-color-dark))"
                fillRule="evenodd"
                d="M5.28 2.498a.5.5 0 0 1 .707-.033l4.047 3.687a2.5 2.5 0 0 1 0 3.696l-4.047 3.687a.5.5 0 1 1-.673-.74L9.36 9.11a1.5 1.5 0 0 0 0-2.218L5.314 3.205a.5.5 0 0 1-.033-.707Z"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        </div>
        <div className="mt-5">
          <QuestionCard question={questionMockData} />
        </div>
        <div className="mt-5">
          <QuestionJoinCard />
        </div>
        <QuestionSeparatorFilterCard />
        <QuestionCommentCard comments={comments} />
      </MainLayout>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [
      {
        params: {
          slug: ["dwsQOX", "what-would-you-choose-a-relationship-full-of"],
        },
      },
    ],
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const { slug } = params as { slug: string[] };
  // Join the slug array to match the ID format expected by the API/Components
  const slugString = slug.join("/");

  // Simulate fetch from DB
  const relatedPosts = relatedPostsMockData;

  return {
    props: {
      slug: slugString,
      relatedPosts,
    },
  };
};
