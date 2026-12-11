# Custom TSX Motion Reference

When authoring custom scenes with `motion_source` / `motion_render_source`:

- **Single TSX module**: Default export React component receiving `{ media, ...props }`.
- **Sandbox constraints**: Even width/height (16–1920), 1–60 fps, `<= 180s`, `<= 256 KiB` code, `<= 64 KiB` JSON props, up to 32 media bindings.
- **Allowed imports**: `react`, `react-dom`, `remotion`, and `@attelier/motion-kit` (`BlurText`, `useTime`, `useSpring`, `prog`, `clamp`, `easeIn`, `easeOut`, `easeInOut`, `lerpRect`, `Frame`, `Clip`).
- **Fonts**: Bundled under `staticFile("fonts/<file>")` (`inter-latin.woff2`, `bricolage-grotesque-latin.woff2`, `jetbrains-mono-latin.woff2`, `anton-latin.woff2`, `bebas-neue-latin.woff2`, `archivo-black-latin.woff2`, `space-grotesk-latin.woff2`, `unbounded-latin.woff2`, `instrument-serif-latin.woff2`), loaded via `FontFace` + `delayRender`.
- **Save safety**: Pass exact project `expectedRevision` and source `expectedVersion` (`0` for new). Match composition fps to source footage (24 fps for generated clips unless blended to 30/60).
