---
name: remotion
description: Use this skill whenever the user requests video generation, video rendering, programmatic video creation, or asks to build/scaffold a video project. This skill scaffolds a new Remotion video project using `npx create-video@latest` and guides the user through creating React-based videos that can be rendered to MP4/GIF.
---

# Remotion Video Generation

Remotion is a framework for programmatically creating videos in React. Use this skill any time the user asks to generate, render, or scaffold a video.

## When to use this skill

Trigger this skill for requests such as:
- "Generate a video that..."
- "Create a video showing..."
- "Render a video of..."
- "Make an animated video..."
- "Build a video with React / programmatic video"
- Any task involving producing an MP4, GIF, or animated video output

## How to scaffold a new Remotion project

1. Run the official scaffolder in the directory where the video project should live:

   ```bash
   npx create-video@latest
   ```

   This command is interactive. It will prompt for:
   - A project name (folder to create)
   - A template (e.g., Hello World, Blank, Audiogram, Stargazer, Remotion Lambda, TikTok, etc.)
   - A package manager (npm, pnpm, yarn, bun)

   If running non-interactively, pass flags, e.g.:

   ```bash
   npx create-video@latest my-video --hello-world --pm=npm
   ```

2. After scaffolding, install dependencies (the scaffolder usually does this automatically):

   ```bash
   cd <project-name>
   npm install
   ```

3. Start the Remotion Studio preview to iterate on the video:

   ```bash
   npm run dev
   ```

   Remotion Studio opens in the browser at http://localhost:3000 and lets you preview compositions live.

4. Render the final video to a file:

   ```bash
   npx remotion render
   ```

   Common render flags:
   - `--codec=h264` (default MP4)
   - `--codec=gif` to produce a GIF
   - `--concurrency=<n>` to control parallelism
   - `<composition-id> <output-file>` to pick a specific composition and output path

## Editing the video content

- Compositions live in `src/Root.tsx` (or `src/Composition.tsx` depending on template). Each `<Composition>` defines id, component, durationInFrames, fps, width, height, and defaultProps.
- Individual scenes are plain React components inside `src/`. Use Remotion hooks:
  - `useCurrentFrame()` — current frame number
  - `useVideoConfig()` — fps, duration, width, height
  - `interpolate(frame, [from, to], [outFrom, outTo])` — animate values
  - `spring({ frame, fps })` — spring-based animation
  - `<Sequence from={...} durationInFrames={...}>` — time-sequenced scenes
  - `<Audio src={...}>`, `<Img src={...}>`, `<Video src={...}>` for media

## Workflow for user video requests

When the user asks for a video:
1. Confirm the concept (subject, length, style, aspect ratio) if not obvious.
2. Scaffold the project with `npx create-video@latest` (choose the Blank or Hello World template unless a more specific template matches).
3. Edit the composition(s) in `src/` to implement the requested video.
4. Run `npm run dev` so the user can preview it in Remotion Studio.
5. Render the final output with `npx remotion render` when they are satisfied.

## References

- Remotion docs: https://www.remotion.dev/docs/
- `create-video` CLI: https://www.remotion.dev/docs/create-video
- Rendering: https://www.remotion.dev/docs/render
