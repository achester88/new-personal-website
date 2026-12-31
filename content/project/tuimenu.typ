#import "/typ/templates/blog.typ": *
#import "../article/blog-tags.typ": custom-tags

// Hero image is rendered above metadata in src/pages/projects/[...slug].astro
#show: main.with(
  title: "Tuimenu",
  desc: [A simple TUI/CLI program launcher written in Rust],
  date: "2025-09-24",
  tags: (
    custom-tags.rust,
    custom-tags.cli,
  ),
)

Tuimenu is a simple Rust-based program intended for opening TUI and CLI applications from a single terminal menu. It allows simple "aliasing" of commands and quick launching of TUI programs from one menu.

== Installation

```bash
cargo install tuimenu
```

Or build from source:

```bash
git clone https://github.com/achester88/tuimenu
cd tuimenu
cargo build --release
chmod +x ./target/release/tuimenu
./target/release/tuimenu
```

== Adding Programs

Edit `~/tuimenu/list.json`:

```json
[
  {
    "cmd": "btop",
    "desc": "A terminal monitor of resources"
  },
  {
    "cmd": "dooit",
    "desc": "A TUI todo manager for the terminal"
  },
  {
    "cmd": "wofi",
    "desc": "A graphical program launcher",
    "args": ["--show", "drun"]
  }
]
```
