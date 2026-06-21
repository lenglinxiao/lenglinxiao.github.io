# GitHub Profile Homepage Design

## Goal

Redesign the existing static GitHub Pages homepage into a polished GitHub Profile style personal site for `lenglinxiao`.

## Direction

Use a refined personal README feel: dark GitHub-like top navigation, light content surface, compact technical identity, and clear entries for blog posts and projects. The personal positioning is "全栈/系统工程 + 技术博客作者".

## Homepage Sections

- Header navigation: `@lenglinxiao`, Blog, Projects, About, GitHub.
- README hero: identity, concise bio, status chips, and primary links.
- Tech stack: compact tags for Linux, ROS2, C++, Python, Web, and system engineering.
- Featured projects: three placeholder project cards that are easy to replace with real project links.
- Latest writing: current Hello World post plus reserved cards for future technical posts.
- About/contact: short writing and engineering focus with GitHub contact link.

## Implementation

Modify the generated static files directly:

- `index.html`: replace the default Hexo layout with the new single-page homepage.
- `css/style.css`: replace the default theme styling with responsive GitHub Profile inspired styling.
- `js/script.js`: simplify to small progressive enhancement for the mobile navigation and active section links.

No build tooling or external runtime dependency is required.

## Verification

Use a lightweight static verification script to ensure the expected sections and links exist, then serve the page locally for visual inspection.
