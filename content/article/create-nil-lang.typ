#import "/typ/templates/blog.typ": *
#import "blog-tags.typ": custom-tags
#import "helpers.typ": web-image

#show: main.with(
  title: "Creating NIL Lang",
  desc: [An interpreted esoteric programming language built for Hack Club's Langjam written in Rust],
  date: "2024-07-09",
  tags: (
    custom-tags.project-blog,
    custom-tags.lang-dev,
    custom-tags.nil,
    custom-tags.rust,
  ),
)

#web-image("nil-demo2.png", alt: "Screenshot of NIL code running in terminal")

= Background

It all started about 3 weeks ago when I first heard about Hack Club's Arcade program (#link("https://hackclub.com/arcade/")[hackclub.com/arcade]) and discovered the Langjam hackathon#super[#link("https://langjam.hackclub.com/")[1]]. I played around with the idea of joining for a while and ultimately decided to, despite the fact that the jam had already been going on for 3 weeks by that point.

NIL was designed from the jump to be a hard to write, esoteric *compiled* programming language, so using the experience gained writing my first programming language #link("https://github.com/achester88/lang")[lang], I followed jauhien's iron-kaleidoscope guide#super[#link("https://github.com/jauhien/iron-kaleidoscope?tab=readme-ov-file#llvm-tutorial-in-the-rust-language")[2]] (which proved to be a terrible, terrible mistake).

= Building NIL

== Everybody starts with Lexwhere

I started off with the lexer following the guide, tweaking the code to fit my need of parsing lines in reverse and only parsing code surrounded by `/* */` characters. It mainly loops through the input by line in reverse and uses regex to detect language items, classifies them accordingly, and wraps them up with the source code position in a Rust Struct. The tokens were then collected and passed as a `Vec` to the Parser.

== Parser, Passing, Pausing

The Parser. Oh, the Parser — this is where it all started. Still dutifully following the iron-kaleidoscope guide, I got started on the Parser. While my first language used a pure single-function recursive parser, iron-kaleidoscope used a recursive descent parser. Already in somewhat unfamiliar territory, I made the choice to remove the REPL part of iron-kaleidoscope, meaning *all* of the parser code needed to be modified to remove `NotComplete` logic.

Similar to the Lexer, the Parser loops through a `Vec` of grammar tokens determining the token type and passing the list of tokens to the proper function to be processed. This allows those functions to operate with certain assumptions based on the designed syntax.

For example:

```text
;{output} (5 + 5)
```

This code first hits the main function loop before being passed to `parse_expression` to be wrapped as an anonymous function (done for simplicity while working with LLVM), then to `parse_expr` and so on. The result makes its way all the way back to the main function to be added to the AST (Abstract Syntax Tree) and passed to the IR builder. While this method does lead to a larger codebase, it makes changing, expanding, and modifying the language much, much easier down the road.

== Screw LLVM

Step 3 in iron-kaleidoscope is where my plans for a compiled language all fell apart. It was supposed to be simple: install `iron-llvm`, then write some code to convert the AST to LLVM IR. After trying to compile with cargo, I was hit with a simple error that would go on to haunt my dreams:

#quote[*"Couldn't execute llvm-config. Error: No such file or directory (os error 2)"*]

After installing Fedora's `llvm` package and hitting the exact same error, I learned it didn't include development features and I would need to build LLVM from source with ninja overnight. I woke up to a half-complete LLVM build and a full 40GB Linux partition. After clearing room, rebuilding a min-size release, discovering `iron-llvm` hadn't been touched in 8+ years, and setting `LLVM_SYS_39_PREFIX` and `PATH`, I finally got past `llvm-config` — only to hit at least 100 errors from LLVM with 0 leads on how to fix them.

So I made the *very* hard decision to throw away several days of work on LLVM and swap to an interpreter to meet the jam deadline.

== Eval for you, Eval for me

Since the iron-kaleidoscope guide was for a compiler, I had to build NIL's Evaluator from scratch, which thanks to the powerful Parser proved to be a relatively easy task. The Evaluator looped over the AST, determined the type of each node, and passed the tree down to a corresponding function. For built-in calls, it referred to a special-forms HashMap connecting names/symbols to Rust functions.

=== Zooming in on Scope

Within NIL, Scope was represented as a struct with two fields for variables and user-defined functions. The function field holds a `HashMap` mapping names to ASTs. The variable field is a `Vec` of `HashMap`s mapping variable names to their current value, allowing nested scope levels — for example, pushing a new `HashMap` for the *then* branch of an `if` statement and removing it afterward. While easy to implement, this turned out to be *very* slow during recursion, but by this point time was running out so `¯\_(ツ)_/¯`.

= Version 1.0!

As of Version 1.0, error handling is half done, with only the Lexer and part of the Parser giving out "good" errors. Besides that, all other features work — try it out at #link("https://github.com/achester88/nil/tree/v1.0.0?tab=readme-ov-file#getting-started")[Getting Started with NIL].

= Author's Note

Here we are, all done. This was my first time writing something like this, so thank you for reading, and I'll try to improve with the next post (and add more pictures).

= References

+ #link("https://langjam.hackclub.com/")[Langjam Website]
+ #link("https://github.com/jauhien/iron-kaleidoscope?tab=readme-ov-file#llvm-tutorial-in-the-rust-language")[Iron Kaleidoscope Guide]
