import { getAllPages, getPage } from "@/lib/mdxUtils";
import { notFound } from "next/navigation";
import React, { Suspense } from "react";

export async function generateStaticParams() {
  const pages = await getAllPages();
  //   console.log(pages);
  return pages.map((page) => ({
    page: page.name,
  }));
}

async function Page({ params }: { params: { page: string } }) {
  const page = await getPage(params.page);
  if (!page) {
    return notFound();
  }
  return (
    <Suspense fallback={<>Loading...</>}>
      <div className="flex flex-col my-6"></div>
      <article className="max-w-7xl mx-auto px-8 py-4 prose prose-zinc prose-invert [&_:is(iframe,img,video)]:rounded-xl [&_:is(iframe,img,video)]:w-full [&_:is(iframe)]:aspect-video [&_:is(iframe,img,video)]:h-full [&_:is(iframe,img,video)]:mb-6">
        {page.content}
      </article>
    </Suspense>
  );
}

export default Page;
