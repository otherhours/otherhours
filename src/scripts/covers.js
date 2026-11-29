// Print each project cover on a fixed-size canvas so the halftone stays consistent.
for (const canvas of document.querySelectorAll("canvas[data-art]")) {
  const ctx = canvas.getContext("2d"),
    w = canvas.width,
    h = canvas.height;
  let seed = 421;
  function noise() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };
  function polygon(points, color, stroke) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  function star(x, y, r, color) {
    polygon(
      [
        [x, y - r],
        [x + r * 0.18, y - r * 0.2],
        [x + r, y],
        [x + r * 0.18, y + r * 0.2],
        [x, y + r],
        [x - r * 0.18, y + r * 0.2],
        [x - r, y],
        [x - r * 0.18, y - r * 0.2],
      ],
      color,
    );
  }
  const ink = "#27271e";
  if (canvas.dataset.art === "openband") {
    rect(0, 0, w, h, "#dab758");
    ctx.beginPath();
    ctx.arc(535, 233, 134, 0, Math.PI * 2);
    ctx.fillStyle = "#ffe296";
    ctx.fill();
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI) / 18;
      ctx.save();
      ctx.translate(535, 233);
      ctx.rotate(a);
      rect(145, 0, 210, 2, "#a38035");
      ctx.restore();
    }
    // A rolled newspaper, laid diagonally across the morning sun.
    ctx.save();
    ctx.translate(421, 291);
    ctx.rotate(-0.22);
    polygon(
      [
        [-161, -98],
        [145, -98],
        [145, 85],
        [132, 97],
        [-161, 97],
      ],
      "#f4e4b0",
      ink,
    );
    rect(-146, -80, 270, 5, ink);
    ctx.fillStyle = ink;
    ctx.font = "bold 28px Georgia";
    ctx.fillText("The Daily Edition", -142, -46);
    rect(-145, -36, 268, 4, ink);
    rect(-145, -19, 75, 65, ink);
    for (let i = 0; i < 7; i++) {
      rect(-58, -18 + i * 10, 80, 3, ink);
      rect(32, -18 + i * 10, 91 - (i % 3) * 10, 3, ink);
    }
    for (let i = 0; i < 3; i++) rect(-144, 57 + i * 9, 265, 2, ink);
    ctx.restore();
  } else if (canvas.dataset.art === "marshward") {
    rect(0, 0, w, h, "#97ae7e");
    for (let i = 0; i < 18; i++) {
      const x = noise() * w,
        y = noise() * h;
      ctx.fillStyle = "#c3cd9c";
      ctx.fillRect(x, y, 25 + noise() * 70, 3);
    }
    // Stepped pixel terrain with paper shadows.
    for (const [base, amplitude, color] of [
      [230, 37, "#8a9e70"],
      [280, 24, "#6d805c"],
      [350, 20, "#475a40"],
    ]) {
      for (let x = 0; x < w; x += 12) {
        const y =
          Math.round(
            (base + Math.sin(x / 72) * amplitude + Math.cos(x / 33) * 13) / 8,
          ) * 8;
        rect(x, y, 12, h - y, color);
      }
    }
    const stone = "#e1d9ac",
      shadow = "#9aab7e";
    function tower(x, y, width, height) {
      rect(x + 7, y + 8, width, height, ink);
      rect(x, y, width, height, ink);
      rect(x + 5, y + 5, width - 10, height - 5, stone);
      rect(x + width - 17, y + 5, 12, height - 5, shadow);
      for (let a = x; a < x + width; a += 20) {
        rect(a, y - 14, 13, 17, ink);
        rect(a + 3, y - 10, 7, 12, stone);
      }
      rect(x + width / 2 - 4, y + 24, 8, 20, ink);
      for (let j = 0; j < 8; j++)
        rect(
          x + 8 + noise() * (width - 24),
          y + 45 + noise() * Math.max(8, height - 50),
          9,
          3,
          shadow,
        );
    }
    tower(408, 194, 76, 124);
    tower(514, 158, 70, 148);
    tower(473, 109, 66, 178);
    tower(459, 241, 94, 79);
    rect(499, 280, 17, 40, ink);
    rect(506, 61, 5, 36, ink);
    polygon(
      [
        [511, 60],
        [554, 64],
        [511, 79],
      ],
      ink,
    );
    function pine(x, y, s) {
      rect(x - 3 * s, y - 43 * s, 6 * s, 43 * s, ink);
      for (let j = 0; j < 5; j++) {
        rect(
          x - (5 + j * 4) * s,
          y - (57 - j * 8) * s,
          (10 + j * 8) * s,
          9 * s,
          ink,
        );
      }
    }
    for (let i = 0; i < 22; i++)
      pine(noise() * 720, 350 + noise() * 100, 0.5 + noise() * 0.7);
  } else {
    rect(0, 0, w, h, "#b5a2ba");
    ctx.strokeStyle = "#89718a";
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.ellipse(460, 282, 180 + i * 24, 43 + i * 8, -0.24, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 10; i++)
      star(250 + noise() * 440, 24 + noise() * 340, 5 + noise() * 12, ink);
    const book = (x, y, cover, paper) => {
      polygon(
        [
          [x, y],
          [x + 126, y - 60],
          [x + 270, y - 8],
          [x + 142, y + 57],
        ],
        cover,
        ink,
      );
      polygon(
        [
          [x, y],
          [x + 142, y + 57],
          [x + 142, y + 81],
          [x, y + 22],
        ],
        paper,
        ink,
      );
      polygon(
        [
          [x + 142, y + 57],
          [x + 270, y - 8],
          [x + 270, y + 15],
          [x + 142, y + 81],
        ],
        paper,
        ink,
      );
      for (let i = 0; i < 3; i++)
        polygon(
          [
            [x + 148, y + 60 + i * 6],
            [x + 266, y + 2 + i * 6],
            [x + 265, y + 3 + i * 6],
          ],
          ink,
        );
    };
    book(242, 283, "#554765", "#f5e9d8");
    book(267, 250, "#c5b3dd", "#eee0ef");
    book(249, 213, "#eadfc9", "#d0bedb");
    star(389, 210, 23, ink);
  }
  const pixels = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const d = (noise() - 0.5) * 19;
    pixels.data[i] += d;
    pixels.data[i + 1] += d;
    pixels.data[i + 2] += d;
  }
  ctx.putImageData(pixels, 0, 0);
}
