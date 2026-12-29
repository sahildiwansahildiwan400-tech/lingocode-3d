// LingoCode 3D — High-Resolution Official Certificate Generator

export function renderCertificate(canvas, info) {
  const W = 1400;
  const H = 990;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Rich parchment / ivory sunlit gradient background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#fffdf7');
  bg.addColorStop(0.5, '#fef9ec');
  bg.addColorStop(1, '#f8eed3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative radial glow behind title
  const glow = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, 560);
  glow.addColorStop(0, 'rgba(250, 204, 21, 0.16)');
  glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle geometric corner accents
  ctx.save();
  ctx.fillStyle = '#0f172a';
  const corners = [
    [0, 0, 1, 1],
    [W, 0, -1, 1],
    [0, H, 1, -1],
    [W, H, -1, -1]
  ];
  corners.forEach(([cx, cy, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 150 * sx, cy);
    ctx.lineTo(cx, cy + 150 * sy);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(cx + 18 * sx, cy);
    ctx.lineTo(cx + 115 * sx, cy);
    ctx.lineTo(cx, cy + 115 * sy);
    ctx.lineTo(cx, cy + 18 * sy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0f172a';
  });
  ctx.restore();

  // Outer ornate navy & gold frames
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 10;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 4;
  ctx.strokeRect(52, 52, W - 104, H - 104);

  ctx.strokeStyle = 'rgba(202, 138, 4, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 64, W - 128, H - 128);

  // Brand Badge
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('LINGOCODE 3D ACADEMY', W / 2, 132);

  ctx.fillStyle = '#ca8a04';
  ctx.font = '600 16px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('★  GLOBAL LANGUAGES  •  INTERACTIVE CODING  •  AI TUTORED  ★', W / 2, 162);

  // Main Title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 62px Georgia, "Times New Roman", serif';
  ctx.fillText('Certificate of Achievement', W / 2, 248);

  // Gold divider
  const divGrad = ctx.createLinearGradient(W / 2 - 260, 0, W / 2 + 260, 0);
  divGrad.addColorStop(0, 'rgba(202,138,4,0)');
  divGrad.addColorStop(0.5, '#ca8a04');
  divGrad.addColorStop(1, 'rgba(202,138,4,0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 260, 276);
  ctx.lineTo(W / 2 + 260, 276);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = '#475569';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('This proudly certifies that', W / 2, 336);

  // Player Name
  const name = (info.playerName || 'Champion Explorer').trim();
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 66px Georgia, "Times New Roman", serif';
  ctx.fillText(name, W / 2, 418);

  // Underline beneath name
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 300, 440);
  ctx.lineTo(W / 2 + 300, 440);
  ctx.stroke();

  // Description
  ctx.fillStyle = '#334155';
  ctx.font = '24px "Segoe UI", system-ui, sans-serif';
  const totalLevels = info.totalLevels || 10;
  ctx.fillText(`has successfully completed all ${totalLevels} progressive 3D mastery levels in`, W / 2, 496);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 31px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(
    info.trackHeading || `${info.languageName} Language  &  ${info.codingName} Programming`,
    W / 2,
    546
  );

  ctx.fillStyle = '#475569';
  ctx.font = '21px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(
    info.trackSubtitle || 'demonstrating mastery from beginner fundamentals through real-world practice.',
    W / 2,
    590
  );

  // Achievement Stat Pills
  const stats = [
    { label: 'TOTAL SCORE', value: String(info.score || 0) },
    { label: 'COINS EARNED', value: String(info.coinsEarned || 0) },
    { label: 'LEVELS DONE', value: `${info.completedCount ?? totalLevels} / ${totalLevels}` },
    { label: 'STARS', value: `${info.stars || 0} / ${totalLevels * 3}` }
  ];
  const cardW = 210;
  const gap = 28;
  const startX = W / 2 - ((cardW * 4 + gap * 3) / 2);

  stats.forEach((s, i) => {
    const x = startX + i * (cardW + gap);
    const y = 638;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, cardW, 92, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(s.label, x + cardW / 2, y + 32);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 32px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(s.value, x + cardW / 2, y + 70);
  });

  // Official Golden Seal in Center-Bottom
  const sealX = W / 2;
  const sealY = 828;
  ctx.save();
  ctx.translate(sealX, sealY);

  // Ribbon tails
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.moveTo(-26, 20);
  ctx.lineTo(-42, 92);
  ctx.lineTo(-16, 78);
  ctx.lineTo(0, 96);
  ctx.lineTo(0, 20);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(26, 20);
  ctx.lineTo(42, 92);
  ctx.lineTo(16, 78);
  ctx.lineTo(0, 96);
  ctx.lineTo(0, 20);
  ctx.closePath();
  ctx.fill();

  // Outer scalloped star seal
  ctx.fillStyle = '#ca8a04';
  ctx.beginPath();
  for (let i = 0; i < 32; i++) {
    const r = i % 2 === 0 ? 58 : 49;
    const a = (i / 32) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();

  const sealInner = ctx.createRadialGradient(-10, -10, 6, 0, 0, 44);
  sealInner.addColorStop(0, '#fef08a');
  sealInner.addColorStop(0.6, '#eab308');
  sealInner.addColorStop(1, '#a16207');
  ctx.fillStyle = sealInner;
  ctx.beginPath();
  ctx.arc(0, 0, 43, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#422006';
  ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('VERIFIED', 0, -4);
  ctx.font = 'bold 20px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('★ 3D ★', 0, 18);
  ctx.restore();

  // Left signature block (Date & ID)
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(160, 845);
  ctx.lineTo(440, 845);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(info.dateStr, 300, 834);

  ctx.fillStyle = '#64748b';
  ctx.font = '15px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('DATE AWARDED', 300, 870);
  ctx.font = '14px monospace';
  ctx.fillText(`ID: ${info.certId}`, 300, 896);

  // Right signature block (AI Tutor Signature)
  ctx.beginPath();
  ctx.moveTo(W - 440, 845);
  ctx.lineTo(W - 160, 845);
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText('ARIA AI Tutor', W - 300, 834);

  ctx.fillStyle = '#64748b';
  ctx.font = '15px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('LINGOCODE 3D ACADEMY', W - 300, 870);
  ctx.font = '14px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('Official Digital Credential', W - 300, 896);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function downloadCertificatePNG(canvas, playerName = 'Explorer') {
  const safe = playerName.trim().replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Explorer';
  const link = document.createElement('a');
  link.download = `LingoCode3D_Certificate_${safe}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
