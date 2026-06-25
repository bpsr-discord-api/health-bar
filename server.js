const express = require('express');
const { createCanvas } = require('canvas');
const app = express();

app.get('/hpbar', (req, res) => {
  const current = parseInt(req.query.current) || 100;
  const max = parseInt(req.query.max) || 100;
  const width = 400;
  const height = 50;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  const percent = Math.min(current / max, 1);
  const barWidth = Math.floor((width - 20) * percent);

  // Background
  ctx.fillStyle = '#1a1a2e';
  ctx.roundRect(0, 0, width, height, 10);
  ctx.fill();

  // Empty bar track
  ctx.fillStyle = '#333355';
  ctx.roundRect(10, 15, width - 20, 20, 6);
  ctx.fill();

  // HP fill color based on percent
  if (percent > 0.5) ctx.fillStyle = '#00e676';
  else if (percent > 0.25) ctx.fillStyle = '#ffca28';
  else ctx.fillStyle = '#e53935';

  if (barWidth > 0) {
    ctx.roundRect(10, 15, barWidth, 20, 6);
    ctx.fill();
  }

  // Gloss overlay
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.roundRect(10, 15, width - 20, 10, 6);
  ctx.fill();

  // HP text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${current} / ${max}`, width / 2, 11);

  res.setHeader('Content-Type', 'image/png');
  res.send(canvas.toBuffer('image/png'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));