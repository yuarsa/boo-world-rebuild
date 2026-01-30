import { GetStaticProps } from "next";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push(
      "/questions/dwsQOX/what-would-you-choose-a-relationship-full-of",
    );
  }, [router]);

  return (
    <>
      <Head>
        <title>Boo</title>
        <meta name="description" content="Join the Boo community" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">BOO</h1>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {},
  };
};
