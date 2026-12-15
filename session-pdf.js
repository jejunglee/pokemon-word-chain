// Pages are drawn in the browser so Hangul, pictures and the student's
// session can be exported without sending the record to a server.
const pdfWidth = 1240;
const pdfHeight = 1754;
const pdfColors = { ink: '#192d50', blue: '#1d4a91', rule: '#8298b2', faint: '#c5cdd6', pale: '#eff5fd' };
const pdfRole = { start: '제시어', student: '학생', computer: '컴퓨터' };
const pdfMethod = { choice: '카드 선택', type: '타자', voice: '말하기' };
const pdfFont = '"Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans CJK KR", sans-serif';

function pageText(ctx, value, x, y, size, opts = {}) {
  ctx.font = (opts.bold ? '750 ' : '400 ') + size + 'px ' + pdfFont;
  ctx.fillStyle = opts.color || pdfColors.ink;
  ctx.textAlign = opts.align || 'left';
  ctx.textBaseline = 'middle';
  if (opts.width) ctx.fillText(value, x, y, opts.width);
  else ctx.fillText(value, x, y);
}

function printDate(date) {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(date);
}

function newPdfPage(title, session, index, total) {
  const canvas = document.createElement('canvas');
  canvas.width = pdfWidth;
  canvas.height = pdfHeight;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, pdfWidth, pdfHeight);
  ctx.fillStyle = pdfColors.blue;
  ctx.fillRect(64, 54, 1112, 10);
  pageText(ctx, '포켓몬 끝말잇기  ·  제중샘 제작', 64, 100, 26, {bold:true, color:pdfColors.blue});
  pageText(ctx, title, 64, 166, 52, {bold:true});
  pageText(ctx, '이름 ____________________', 64, 225, 28);
  pageText(ctx, printDate(session.started), 1176, 225, 27, {align:'right'});
  ctx.fillStyle = pdfColors.rule;
  ctx.fillRect(64, 1657, 1112, 2);
  pageText(ctx, session.partner + '와 함께  ·  학생 ' + session.level + '단계  ·  컴퓨터 ' + session.ai + '단계',
    64, 1696, 24);
  pageText(ctx, (index + 1) + ' / ' + total, 1176, 1696, 24, {align:'right'});
  return {canvas, ctx};
}

function loadPdfPicture(src, cache) {
  if (!cache.has(src)) cache.set(src, new Promise(resolve => {
    const image = new Image();
    const timer = setTimeout(() => resolve(null), 5000);
    const done = value => { clearTimeout(timer); resolve(value); };
    image.onload = () => done(image);
    image.onerror = () => done(null);
    image.src = src;
  }));
  return cache.get(src);
}

function curriculumPicture(ctx, entry, image, x, y, size) {
  if (entry.atlas && !entry.image) {
    const w = image.naturalWidth / 4, h = image.naturalHeight / 4;
    const pad = entry.atlas.atlas ? 0 : 0.065;
    ctx.drawImage(image,
      (entry.atlas.index % 4 + pad) * w, (Math.floor(entry.atlas.index / 4) + pad) * h,
      w * (1 - 2 * pad), h * (1 - 2 * pad), x, y, size, size);
    return;
  }
  const scale = size / Math.max(image.naturalWidth, image.naturalHeight);
  const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
  ctx.drawImage(image, x + (size - w) / 2, y + (size - h) / 2, w, h);
}

function practiceBoxes(ctx, word, x, y, size, trace) {
  [...word].forEach((letter, i) => {
    const left = x + i * size;
    ctx.strokeStyle = pdfColors.rule;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(left, y, size, size);
    if (trace) pageText(ctx, letter, left + size / 2, y + size / 2, size * .78,
      {align:'center', bold:true, color:'#9da9b5'});
  });
}

function outlinePicture(ctx, entry, image, x, y, size) {
  const canvas = document.createElement('canvas');
  const grid = 172, margin = 6;
  canvas.width = canvas.height = grid;
  const sketch = canvas.getContext('2d', {willReadFrequently:true});
  sketch.fillStyle = '#fff';
  sketch.fillRect(0, 0, grid, grid);
  curriculumPicture(sketch, entry, image, margin, margin, grid - margin * 2);
  const source = sketch.getImageData(0, 0, grid, grid);
  const output = sketch.createImageData(grid, grid);
  output.data.set(coloringOutline(source.data, grid));
  sketch.putImageData(output, 0, 0);
  ctx.drawImage(canvas, x, y, size, size);
  canvas.width = canvas.height = 1;
}

function coloringOutline(pixels, width) {
  // Lightly smooth the source, then keep local peaks in horizontal/vertical
  // color contrast. Interiors stay white for crayons and pencils.
  const count = width * width;
  const smooth = new Uint8Array(count * 3);
  for (let py = 1; py < width - 1; py++) {
    for (let px = 1; px < width - 1; px++) {
      const i = py * width + px;
      for (let c = 0; c < 3; c++) {
        smooth[i * 3 + c] = (pixels[i * 4 + c] * 4 + pixels[(i - 1) * 4 + c] +
          pixels[(i + 1) * 4 + c] + pixels[(i - width) * 4 + c] + pixels[(i + width) * 4 + c]) / 8;
      }
    }
  }
  const contrast = new Uint8Array(count);
  const direction = new Int16Array(count);
  for (let py = 3; py < width - 3; py++) {
    for (let px = 3; px < width - 3; px++) {
      const i = py * width + px;
      let gx = 0, gy = 0;
      for (let c = 0; c < 3; c++) {
        gx = Math.max(gx, Math.abs(smooth[(i - 1) * 3 + c] - smooth[(i + 1) * 3 + c]));
        gy = Math.max(gy, Math.abs(smooth[(i - width) * 3 + c] - smooth[(i + width) * 3 + c]));
      }
      contrast[i] = Math.max(gx, gy);
      direction[i] = gx >= gy ? 1 : width;
    }
  }
  const output = new Uint8ClampedArray(count * 4);
  output.fill(255);
  const ink = i => { output[i * 4] = output[i * 4 + 1] = output[i * 4 + 2] = 32; };
  for (let i = width * 4; i < count - width * 4; i++) {
    const d = direction[i];
    if (contrast[i] < 42 || contrast[i] < contrast[i - d] || contrast[i] < contrast[i + d]) continue;
    ink(i);
    ink(i + d);
  }
  return output;
}

function worksheetBatches(entries) {
  const pages = [];
  let pair = [];
  entries.forEach((entry, index) => {
    const item = { entry, number: index + 1 };
    if (entry.text.length > 9) {
      if (pair.length) pages.push(pair);
      pages.push([item]);
      pair = [];
      return;
    }
    pair.push(item);
    if (pair.length === 2) {
      pages.push(pair);
      pair = [];
    }
  });
  if (pair.length) pages.push(pair);
  return pages;
}

async function worksheetPage(ctx, items, pictures) {
  pageText(ctx, '그림이 있는 단어는 색칠해요. 모든 단어는 회색 글자를 따라 써요.', 64, 276, 29, {width:1105});
  await Promise.all(items.map(async ({entry, number}, index) => {
    const top = 309 + index * 655;
    const file = entry.image || entry.atlas?.file;
    const picture = file ? await loadPdfPicture(file, pictures) : null;
    ctx.fillStyle = pdfColors.rule;
    ctx.fillRect(64, top, 1112, 2);
    pageText(ctx, number + '. ' + entry.text, 72, top + 36, 51, {bold:true, width:965});
    pageText(ctx, pdfRole[entry.role], 1172, top + 35, 24, {align:'right', color:pdfColors.blue});
    const lines = entry.text.length > 9 ? entry.text.match(/.{1,8}/gu) : [entry.text];
    if (!picture) {
      pageText(ctx, '그림 없음', 80, top + 95, 29, {bold:true, color:pdfColors.blue});
      lines.forEach((line, row) => {
        const size = Math.min(170, Math.floor(904 / line.length));
        const tracingY = top + 145 + row * 192;
        pageText(ctx, '따라 쓰기', 80, tracingY + size / 2, 29, {bold:true});
        practiceBoxes(ctx, line, 239, tracingY, size, true);
      });
      return;
    }
    pageText(ctx, '원래 색 그림', 331, top + 84, 29, {align:'center', bold:true});
    pageText(ctx, '색칠하는 그림', 900, top + 84, 29, {align:'center', bold:true});
    ctx.strokeStyle = pdfColors.faint;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(68, top + 103, 526, 257);
    ctx.strokeRect(637, top + 103, 526, 257);
    curriculumPicture(ctx, entry, picture, 213, top + 112, 236);
    outlinePicture(ctx, entry, picture, 782, top + 112, 236);
    lines.forEach((line, row) => {
      const size = Math.min(118, Math.floor(904 / line.length));
      const tracingY = top + 381 + row * 256;
      const writingY = tracingY + 126;
      pageText(ctx, '따라 쓰기', 80, tracingY + size / 2, 29, {bold:true});
      pageText(ctx, '혼자 쓰기', 80, writingY + size / 2, 29, {bold:true});
      practiceBoxes(ctx, line, 239, tracingY, size, true);
      practiceBoxes(ctx, line, 239, writingY, size, false);
    });
  }));
}

function evaluationPage(ctx, session, entries, offset) {
  const summary = [
    ['학생이 이은 단어', session.studentScore + '개'],
    ['컴퓨터가 이은 단어', session.computerScore + '개'],
    ['다시 시도한 답', session.wrongAttempts + '회'],
    ['힌트 보기', session.hintsOpened + '회']
  ];
  if (session.level === 'C') summary.push(['시간 초과', (session.timedOut ?? 0) + '회']);
  const tileWidth = (1112 - (summary.length - 1) * 15) / summary.length;
  summary.forEach(([label, value], index) => {
    const x = 64 + index * (tileWidth + 15);
    ctx.fillStyle = pdfColors.pale;
    ctx.fillRect(x, 264, tileWidth, 99);
    pageText(ctx, label, x + 14, 291, 24, {bold:true, width:tileWidth - 28});
    pageText(ctx, value, x + 14, 330, 37, {bold:true, color:pdfColors.blue});
  });
  pageText(ctx, session.finished ? '완료한 게임 기록' : '다운로드 시점까지의 진행 기록', 64, 397, 26, {bold:true});
  const columns = [82, 183, 370, 895];
  ctx.fillStyle = pdfColors.blue;
  ctx.fillRect(64, 430, 1112, 46);
  ['순서','차례','단어','입력 방법'].forEach((label, i) =>
    pageText(ctx, label, columns[i], 453, 27, {bold:true, color:'#fff'}));
  entries.forEach((entry, index) => {
    const y = 476 + index * 55;
    if (index % 2 === 0) {
      ctx.fillStyle = pdfColors.pale;
      ctx.fillRect(64, y, 1112, 55);
    }
    [String(offset + index + 1), pdfRole[entry.role], entry.text, pdfMethod[entry.method] || '—'].forEach((value, i) =>
      pageText(ctx, value, columns[i], y + 27, 29, {bold:i === 2, width:i === 2 ? 492 : undefined}));
  });
  pageText(ctx, '교사 메모', 64, 1510, 30, {bold:true});
  ctx.fillStyle = pdfColors.rule;
  ctx.fillRect(64, 1560, 1112, 2);
  ctx.fillRect(64, 1615, 1112, 2);
}

async function canvasJpeg(canvas) {
  const blob = canvas.toBlob && await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .88));
  if (blob?.arrayBuffer) return new Uint8Array(await blob.arrayBuffer());
  const jpeg = canvas.toDataURL('image/jpeg', .88);
  if (!jpeg.startsWith('data:image/jpeg;base64,')) throw new Error('PDF page could not be rendered');
  return Uint8Array.from(atob(jpeg.slice(jpeg.indexOf(',') + 1)), letter => letter.charCodeAt(0));
}

function assembleSessionPdf(images) {
  // Keep binary image streams intact and compute all offsets in bytes.
  const encoder = new TextEncoder(), chunks = [], offsets = [0];
  let length = 0;
  const append = value => {
    const bytes = typeof value === 'string' ? encoder.encode(value) : value;
    chunks.push(bytes);
    length += bytes.length;
  };
  const object = (id, ...body) => {
    offsets[id] = length;
    append(id + ' 0 obj\n');
    body.forEach(append);
    append('\nendobj\n');
  };
  append('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const pageRefs = images.map((_, i) => (3 + i * 3) + ' 0 R').join(' ');
  object(2, '<< /Type /Pages /Count ' + images.length + ' /Kids [' + pageRefs + '] >>');
  images.forEach((bytes, i) => {
    const page = 3 + i * 3, image = page + 1, contents = page + 2;
    object(page, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /PageImage ' +
      image + ' 0 R >> >> /Contents ' + contents + ' 0 R >>');
    object(image, '<< /Type /XObject /Subtype /Image /Width ' + pdfWidth + ' /Height ' + pdfHeight +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n', bytes, '\nendstream');
    const draw = 'q\n595.28 0 0 841.89 0 0 cm\n/PageImage Do\nQ\n';
    object(contents, '<< /Length ' + draw.length + ' >>\nstream\n' + draw + 'endstream');
  });
  const start = length;
  append('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  offsets.slice(1).forEach(pos => append(String(pos).padStart(10, '0') + ' 00000 n \n'));
  append('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + start + '\n%%EOF\n');
  return new Blob(chunks, {type:'application/pdf'});
}

async function createSessionPdf(session, kind) {
  const worksheet = kind === 'worksheet';
  const title = worksheet ? '색칠하고 단어 따라 쓰기' : '끝말잇기 평가 결과지';
  const worksheetPages = worksheet ? worksheetBatches(session.entries) : [];
  const perPage = 18;
  const pages = Math.max(1, worksheet ? worksheetPages.length : Math.ceil(session.entries.length / perPage));
  const pictures = new Map(), images = [];
  await document.fonts?.ready;
  for (let i = 0; i < pages; i++) {
    const {canvas, ctx} = newPdfPage(title, session, i, pages);
    const offset = i * perPage;
    const entries = session.entries.slice(offset, offset + perPage);
    try {
      if (worksheet) await worksheetPage(ctx, worksheetPages[i] || [], pictures);
      else evaluationPage(ctx, session, entries, offset);
      images.push(await canvasJpeg(canvas));
    } finally {
      canvas.width = canvas.height = 1;
    }
  }
  return assembleSessionPdf(images);
}

function sessionPdfName(session, kind) {
  const day = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Seoul'}).format(session.started);
  return '포켓몬-끝말잇기-' + (kind === 'worksheet' ? '따라쓰기-' : '평가결과지-') + day + '.pdf';
}
