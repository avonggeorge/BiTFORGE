# Studio 10.6 — Digital Theatre
Install by extracting this patch into the existing BiTFORGE project root. No npm packages, environment variables or database migrations are required.

- /resources/videos — featured native player and filterable film library.
- /resources/videos/intelligence-with-oversight
- /resources/videos/trust-beyond-the-perimeter
- /resources/videos/the-living-digital-twin

Three original 24-second silent motion explainers, rendered as H.264 MP4 (960×540, 24 fps, yuv420p, faststart), with existing concept artwork repurposed into posters. All media files are local. Native controls, chapter seeking, MP4 downloads and full expanded transcripts. No autoplay or third-party tracking. These are simplified educational concepts, not product footage or predictions. The chapter timestamps are 0, 6, 12 and 18 seconds. Each player uses preload=none; video only loads when requested.

The optional renderer uses Python, Pillow, ffmpeg and Inter fonts. Existing artwork is required; fonts can be located through BF_FONT_DIR. Rendering is not part of the Next.js deployment.

Validation:
```bash
npm run typecheck
npm run build
node tools/verify-videos-106.mjs
npm run start
# in another terminal:
node tools/verify-videos-106.mjs http://localhost:3000
```
The optional verification script uses ffprobe and ffmpeg for full media decode checks.
