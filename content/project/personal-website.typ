#import "/typ/templates/blog.typ": *
#import "../article/blog-tags.typ": custom-tags

// Hero image is rendered above metadata in src/pages/projects/[...slug].astro
#show: main.with(
  title: "This Website",
  desc: [Personal website built with Astro and Typst (Naptie/tylant)],
  date: "2024-07-09",
  tags: (
    custom-tags.web,
  ),
)

Previously based on #link("https://github.com/kirontoo/astro-theme-cody")[Astro Theme Cody] and migrated to #link("https://github.com/Naptie/tylant")[Naptie/tylant] for Typst-authored articles.

Companion server: #link("https://mcserver.anthonychester.dev")[mcserver.anthonychester.dev]
