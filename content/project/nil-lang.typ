#import "/typ/templates/blog.typ": *
#import "../article/blog-tags.typ": custom-tags

// Hero image is rendered above metadata in src/pages/projects/[...slug].astro
#show: main.with(
  title: "NIL Lang",
  desc: [My submission for the 2024 Hack Club Langjam],
  date: "2024-07-09",
  tags: (
    custom-tags.rust,
    custom-tags.cli,
    custom-tags.nil,
  ),
)

NIL is a simple esoteric interpreted programming language written in Rust. NIL code is written bottom to top, and reverses typical syntax with function calls wrapped in curly brackets and variables written value first.

== Example Code

```text
/*
;{output} {hello_world} ,Hello,
) {x} hello_world  ;,World,  ;{output} x
def (
*/
```

Read the docs #link("https://github.com/achester88/nil/blob/main/DOCS.md")[here] or check out the blog post #link("/article/create-nil-lang/")[Creating NIL Lang].
