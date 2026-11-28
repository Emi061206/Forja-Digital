import Link from "next/link";
import type { AnchorHTMLAttributes, HTMLAttributes } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { PreWithCopy } from "@/components/blog/PreWithCopy";

interface MdxContentProps {
  source: string;
}

function CustomLink({
  href = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

const mdxComponents = {
  a: CustomLink,
  pre: (props: HTMLAttributes<HTMLPreElement>) => <PreWithCopy {...props} />,
};

/**
 * Compila y renderiza contenido MDX en el servidor con resaltado de sintaxis
 * Shiki (`github-dark-default`), IDs automáticos en encabezados y tipografía editorial.
 */
export function MdxContent({ source }: MdxContentProps) {
  return (
    <div className="prose prose-invert max-w-none prose-headings:scroll-mt-24 prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-forja-white prose-p:leading-relaxed prose-p:text-zinc-300 prose-a:text-forja-neon prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-forja-neon prose-blockquote:bg-forja-obsidian/80 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:not-italic prose-blockquote:text-forja-muted prose-strong:text-forja-white prose-code:rounded prose-code:bg-forja-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-forja-neon prose-code:before:content-none prose-code:after:content-none prose-li:text-zinc-300">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            rehypePlugins: [
              rehypeSlug,
              [
                rehypePrettyCode,
                {
                  theme: "github-dark-default",
                  keepBackground: false,
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
