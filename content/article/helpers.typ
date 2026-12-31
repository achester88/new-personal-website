// Target-aware image helper for Naptie/tylant (astro-typst).
// In HTML builds, Typst's native #image("/public/...") does not emit a web URL,
// so emit <img src="/..." /> for HTML and native #image("/public/...") for PDFs.
#import "/typ/templates/mod.typ": sys-is-html-target

#let web-image(filename, alt: "") = {
  let prefix = ""
  if sys-is-html-target {
    html.elem("img", attrs: (
      "src": prefix + "/" + filename,
      "alt": alt,
    ))
  } else {
    image("/public/" + filename, alt: alt)
  }
}
