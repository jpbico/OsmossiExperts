// Usage: node reel.js <spec.json> <out.mp4> [seconds-per-frame]
// Renders the 4 Reel frames, then builds a 1080x1920 30fps H.264 MP4 with a slow
// zoom on each frame and soft crossfades. Photo-only: no clips, no music
// (music is picked in Instagram's licensed library when posting).
const fs = require('fs'), { execFileSync } = require('child_process');
const { render } = require('./render');

(async () => {
  const [specFile, out, secArg] = process.argv.slice(2);
  const sec = Number(secArg || 3.5), fade = 0.5, fps = 30, n = Math.round(sec * fps);
  const frames = await render('reel', JSON.parse(fs.readFileSync(specFile, 'utf8')),
    out.replace(/\.mp4$/, '_frame.png'));
  const args = ['-y'];
  // One still per input; zoompan turns it into `n` frames (sec × fps).
  frames.forEach(f => args.push('-i', f));
  const parts = frames.map((_, i) =>
    `[${i}:v]scale=2160:3840,zoompan=z='min(zoom+0.0006,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${n}:s=1080x1920:fps=${fps},setsar=1[v${i}]`);
  let last = 'v0', offset = 0;
  for (let i = 1; i < frames.length; i++) {
    offset += sec - fade;
    parts.push(`[${last}][v${i}]xfade=transition=fade:duration=${fade}:offset=${offset.toFixed(2)}[x${i}]`);
    last = `x${i}`;
  }
  args.push('-filter_complex', parts.join(';'), '-map', `[${last}]`,
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', out);
  execFileSync('ffmpeg', args, { stdio: 'ignore' });
  const total = frames.length * sec - (frames.length - 1) * fade;
  console.log('wrote', out, `(${frames.length} frames, ~${total.toFixed(1)}s)`);
})();
