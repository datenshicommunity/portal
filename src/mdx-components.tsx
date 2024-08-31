import type { MDXComponents } from "mdx/types";
import Image from "./components/ui/image";
import { ImageProps } from "next/image";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    img: (props) => (
      // eslint-disable-next-line jsx-a11y/alt-text
      <Image width={1280} height={720} {...(props as ImageProps)} />
    ),
    ...components,
  };
}
