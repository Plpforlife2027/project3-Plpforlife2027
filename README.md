# My portfolio site

**See it live: https://plpforlife2027.github.io/project3-Plpforlife2027/**

A single-page React site that shows my projects, what I work with, and how to reach me.
It started as Project 3 for my web computing class (CS 344) at Pace University.

## How it works

- **The black hole** ([`blackHole.js`](src/components/blackHole.js)) is drawn live on
  the graphics card with WebGL. Browsers without WebGL get a still version.
- **The pixel-art scenes** ([`scenes.js`](src/scenes.js)) are drawn in code on a
  320×180 canvas. They are illustrations of the projects. The other pictures are real
  screenshots.
- **Animations** ([`useAnimation.js`](src/useAnimation.js)) only run while you can see
  them, and stand still if your system asks for reduced motion.
- **The project picker** ([`projects.js`](src/components/projects.js)) also works with
  the arrow keys. To add a project, add it to the list at the top of that file.

## Run it

You need [Node.js](https://nodejs.org).

```
npm ci
npm start
```

The site opens at http://localhost:3000.
