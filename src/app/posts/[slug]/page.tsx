import fs from "node:fs/promises";
import { MDXRemote } from "next-mdx-remote/rsc";

async function Posts() {
  const res = await fs.readFile(`src/posts/tst.md`);
  console.log(res);
  const markdown = await res;
  return <MDXRemote source={markdown} />;
}

export default Posts;
