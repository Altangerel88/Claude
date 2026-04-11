# Project Instructions for Claude

This file gives Claude Code project-specific guidance for this repository.

## Skills

### Video generation — use the `remotion` skill

Whenever the user requests video generation (e.g. "generate a video", "create a
video", "render a video", "make an animated video", or anything that requires
producing an MP4, GIF, or other animated video output), you MUST use the
`remotion` skill located at `.claude/skills/remotion/SKILL.md`.

That skill scaffolds a new video project using:

```bash
npx create-video@latest
```

and then guides editing, previewing, and rendering the video with Remotion.

Do not attempt to generate videos by other means (ffmpeg one-offs, ad-hoc
scripts, etc.) unless the user explicitly asks you to avoid Remotion.
