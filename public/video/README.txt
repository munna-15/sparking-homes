HERO VIDEO
==========
1. Put your files in this folder, for example hero.mp4, hero.webm and hero-poster.jpg.
2. Open src/config/site.ts and set:

   hero: {
     video: { mp4: "/video/hero.mp4", webm: "/video/hero.webm" },
     poster: "/video/hero-poster.jpg",
     image: undefined,
   },

Tips for a fast, professional result
- Length 8 to 15 seconds, seamless loop, no audio, calm movement (it sits behind text).
- 1920x1080 is enough. Keep each file under about 4 MB.
- Shoot or choose footage with a darker/quiet area on the left for the headline.

Convert with ffmpeg (free):
  ffmpeg -i source.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 28 -preset slow -movflags +faststart public/video/hero.mp4
  ffmpeg -i source.mp4 -an -vf "scale=1920:-2,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 public/video/hero.webm
  ffmpeg -i source.mp4 -frames:v 1 -vf "scale=1920:-2" public/video/hero-poster.jpg

Behaviour built in
- The poster image shows instantly, then the video fades in when ready.
- Visitors with "reduce motion" or Data Saver turned on get the poster only.
- A pause/play button is shown on the video for accessibility.
- No video set? Use a single photo via hero.image, or leave it empty for a placeholder.
