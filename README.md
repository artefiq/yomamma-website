# Yo! Mamma website

The developer website for the Yo! Mamma iPhone app: a home page, support (`/support`) and the privacy policy (`/privacy`). These are the Marketing, Support and Privacy Policy URLs in App Store Connect.

Built with Next.js (static export), Tailwind CSS and Motion. Colours and type follow the app's `Theme.swift`.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `out/`.

## Where things are

- `src/site.config.ts`: publisher name, contact email, TestFlight/App Store link, site URL, team list.
- `src/app/privacy/page.tsx`: the privacy policy. Keep it in step with what the app actually does.
- `src/components/home/`: the home page sections.
- `public/clips/`: short screen recordings, each as HEVC `.mp4`, VP9 `.webm` and a `.jpg` poster. They load only when scrolled near, and not at all on Data Saver.
- `public/crew/`: the characters' faces, one per mood.

To re-cut a clip from a simulator recording (1080 px tall, 30 fps):

```bash
ffmpeg -ss 2 -t 10 -i in.mov -an -vf "fps=30,scale=-2:1080" -c:v libx265 -crf 25 -tag:v hvc1 -pix_fmt yuv420p -movflags +faststart public/clips/name.mp4
ffmpeg -ss 2 -t 10 -i in.mov -an -vf "fps=30,scale=-2:1080" -c:v libvpx-vp9 -crf 33 -b:v 0 public/clips/name.webm
```

## Deploy

Import the GitHub repo into Vercel; it detects Next.js. `vercel.json` redirects `/contact` to `/support`.

See [TODO.md](TODO.md) for what's left.
