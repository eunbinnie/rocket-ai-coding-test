import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>로켓에이아이 코딩 테스트</title>
      </Head>
      <div className="max-w-md bg-brown-100 min-h-dvh mx-auto">
        <Component {...pageProps} />
      </div>
    </>
  );
}
