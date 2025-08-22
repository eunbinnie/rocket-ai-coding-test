import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>로켓에이아이 코딩 테스트</title>
      </Head>
      <div className="font-batang mx-auto min-h-dvh max-w-md bg-brown-100">
        <Component {...pageProps} />
      </div>
    </>
  );
}
