import type { APIContext } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { NodeCompiler } from "@myriaddreamin/typst-ts-node-compiler";
import { resolve } from "path";
import { kSiteAuthor } from "$consts";

const projectRoot = process.cwd();
const pdfCompiler = NodeCompiler.create({
  workspace: projectRoot,
  fontArgs: [{ fontPaths: [resolve(projectRoot, "assets/fonts/")] }],
});

function escapeTypst(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]")
    .replace(/#/g, "\\#")
    .replace(/\$/g, "\\$")
    .replace(/@/g, "\\@");
}

export async function getStaticPaths() {
  const posts = (await getCollection("blog")).filter(
    (post) => !post.data.draft
  );
  return posts.map((post) => ({
    params: { slug: post.id },
    props: post,
  }));
}

type Props = CollectionEntry<"blog">;

export async function GET({ params, props }: APIContext) {
  const slug = params.slug!;
  const post = props as Props;
  const title = escapeTypst(post.data.title);
  const desc = escapeTypst(
    typeof post.data.description === "string" ? post.data.description : ""
  );
  const formattedDate = post.data.date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Wraps the post with a top-level PDF title header.
  // Tip: add `#pagebreak()` after the #align block if you prefer a dedicated cover page.
  const mainFileContent = `
#set page(paper: "us-letter", margin: (x: 0.9in, y: 0.9in))
#set text(size: 10.5pt)

#align(center)[
  #v(0.5em)
  #text(24pt, weight: "bold")[${title}]
  ${desc ? `#v(0.45em)\n  #text(11pt, style: "italic", fill: luma(90))[${desc}]` : ""}
  #v(0.55em)
  #text(10pt, fill: luma(110))[${escapeTypst(kSiteAuthor)} · ${formattedDate}]
  #v(0.9em)
  #line(length: 100%, stroke: 0.6pt + luma(180))
  #v(1.2em)
]

#include "/content/article/${slug}.typ"
`;

  const buffer = pdfCompiler.pdf({
    mainFileContent,
    inputs: {
      "build-kind": "post",
    },
  });

  return new Response(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${slug}.pdf"`,
    },
  });
}
