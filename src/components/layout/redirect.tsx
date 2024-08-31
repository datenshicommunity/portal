import Head from "next/head";
import React from "react";

const Redirect = ({ url, name }: { url: string; name: string }) => {
  return (
    <>
      <Head>
        <meta key="refresh" httpEquiv="refresh" content={`0; url=${url}`}></meta>
      </Head>
      <p>
        Redirecting to <a href={url}>{name}</a>
      </p>
    </>
  );
};

export default Redirect;
