const adventureDirections = {
  ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowRight: [1, 0]
};

// The tabletop companions are built from shaded meshes in world space.
function companionMeshes() {
  const dark = '#292333';
  const cream = '#fff0c0';
  const yellow = '#ffcd43';
  const brown = '#b97548';
  const orange = '#f38a50';
  const blue = '#59b9c8';
  const shape = (color, x, y, z, rx, ry, rz, tilt = 0, stride = 0) =>
    ({ color, x, y, z, rx, ry, rz, tilt, stride });
  const pair = (color, x, y, z, rx, ry, rz, tilt = 0, stride = 0) => [-1, 1].map(side =>
    shape(color, side * x, y, z, rx, ry, rz, side * tilt, side * stride));
  const face = (eyeY, eyeZ) => [
    ...pair(dark, .21, eyeY, eyeZ, .076, .103, .058),
    ...pair('#ffffff', .205, eyeY + .03, eyeZ + .048, .028, .034, .024),
    shape(dark, 0, eyeY - .13, eyeZ + .09, .065, .035, .044)
  ];
  const feet = (color, size = .18) => pair(color, .31, .17, .19, size, .15, .31, 0, 1);
  return {
    25: [
      shape('#d59438', .38, .52, -.53, .13, .34, .16, -.66),
      shape(yellow, .59, .84, -.65, .16, .33, .19, -.61),
      shape(yellow, .82, 1.13, -.68, .25, .26, .17, -.76),
      ...feet(yellow), shape(yellow, 0, .52, 0, .48, .51, .40),
      ...pair(yellow, .43, .67, .17, .15, .30, .16, .30, -1),
      shape(yellow, 0, 1.14, .08, .53, .47, .42),
      ...pair(yellow, .37, 1.62, .02, .16, .38, .14, -.42),
      ...pair(dark, .48, 1.89, .02, .12, .17, .11, -.42),
      ...pair('#ec5245', .36, 1.04, .393, .113, .096, .053),
      ...face(1.25, .453)
    ],
    133: [
      shape(brown, 0, .87, -.76, .30, .36, .62),
      shape(cream, 0, .99, -1.14, .26, .29, .34),
      ...pair(brown, .25, .24, -.40, .14, .24, .17, 0, -1),
      ...pair(brown, .24, .24, .30, .14, .24, .17, 0, 1),
      shape(brown, 0, .57, -.18, .42, .33, .60),
      shape(cream, 0, .70, .24, .45, .32, .40),
      ...pair(cream, .26, .83, .32, .20, .28, .27, -.50),
      shape(brown, 0, 1.09, .37, .48, .40, .40),
      ...pair(brown, .34, 1.59, .29, .17, .43, .14, -.36),
      ...pair('#734531', .36, 1.61, .411, .094, .29, .038, -.36),
      ...face(1.17, .73)
    ],
    4: [
      shape(orange, .26, .29, -.49, .16, .18, .59),
      shape('#ef5740', .37, .58, -.92, .21, .34, .21, -.20),
      shape('#ffbd3f', .37, .56, -.84, .13, .26, .15, -.20),
      ...feet(orange), shape(orange, 0, .54, 0, .44, .53, .38),
      shape(cream, 0, .47, .27, .32, .37, .18),
      ...pair(orange, .39, .63, .18, .14, .27, .15, .35, -1),
      shape(orange, 0, 1.11, .10, .46, .43, .42),
      shape(orange, 0, .98, .38, .34, .18, .24), ...face(1.19, .48)
    ],
    7: [
      shape(blue, 0, .40, -.56, .20, .22, .34),
      ...feet(blue), shape('#d5a56d', 0, .59, -.03, .52, .50, .44),
      shape('#865232', 0, .66, -.27, .49, .47, .35),
      shape(cream, 0, .51, .28, .36, .43, .19),
      ...pair(blue, .45, .61, .15, .16, .27, .17, .42, -1),
      shape(blue, 0, 1.17, .15, .48, .43, .40), ...face(1.24, .53)
    ]
  };
}

function ellipsoidFaces(rows = 10, columns = 16) {
  const point = (row, column) => {
    const latitude = Math.PI * row / rows;
    const longitude = 2 * Math.PI * column / columns;
    return [Math.sin(latitude) * Math.cos(longitude), Math.cos(latitude), Math.sin(latitude) * Math.sin(longitude)];
  };
  return Array.from({ length: rows * columns }, (_, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    return [point(row, column), point(row + 1, column), point(row + 1, column + 1), point(row, column + 1)];
  });
}

function createAdventure(canvas, onReach, onPosition) {
  const context = canvas.getContext('2d');
  const sphere = ellipsoidFaces();
  const ballSphere = ellipsoidFaces(18, 20);
  const models = companionMeshes();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const targets = [[2.9, -.8], [-2.2, -1.9], [3.42, 1.85], [-3.48, .55], [1.38, -2.2], [-.90, 2.04]];
  const held = new Set();
  let player, goal, destination, model, heading, frame, previous, gait;
  let width, height, scale, pixelRatio, active = false;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const toGround = (x, z) => ({ x: clamp(x, -3.85, 3.85), z: clamp(z, -2.5, 2.5) });
  const near = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const perspective = z => 1 / (1 - z * .095);
  function project(x, y, z) {
    const depth = perspective(z);
    return [width / 2 + x * scale * depth, height * .64 + (z * height * .091 - y * scale * .88) * depth];
  }
  function reset(id) {
    stop();
    model = models[id];
    player = { x: -3.2, z: 1.42 };
    heading = .58;
    gait = 0;
  }
  function start(round) {
    const [x, z] = targets[round % targets.length];
    goal = { x, z };
    active = true;
    describePosition();
    draw();
  }
  function stop() {
    active = false;
    cancelAnimationFrame(frame);
    frame = previous = 0;
    destination = null;
    held.clear();
  }
  function describePosition() {
    const dx = goal.x - player.x;
    const dz = goal.z - player.z;
    const side = Math.abs(dx) < .65 ? '' : dx < 0 ? '왼쪽' : '오른쪽';
    const depth = Math.abs(dz) < .65 ? '' : dz < 0 ? '위쪽' : '아래쪽';
    onPosition(`몬스터볼은 ${[side, depth].filter(Boolean).join(' ') || '바로 앞'}에 있어요.`);
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return false;
    pixelRatio = Math.min(devicePixelRatio || 1, 1.5);
    scale = Math.min(width / 10.5, height / 4.6);
    const pixelsWide = Math.round(width * pixelRatio);
    const pixelsHigh = Math.round(height * pixelRatio);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    return true;
  }
  function ring(x, z, radius, color, outline) {
    const [sx, sy] = project(x, 0, z);
    const size = scale * perspective(z) * radius;
    context.beginPath();
    context.ellipse(sx, sy, size, size * .35, 0, 0, 2 * Math.PI);
    context.fillStyle = color;
    context.fill();
    if (outline) {
      context.strokeStyle = outline;
      context.lineWidth = 2;
      context.stroke();
    }
  }

  function addFaces(queue, parts, origin, angle, pace, faces = sphere) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    for (const part of parts) {
      const { x, y, z, rx, ry, rz, color, tilt = 0, stride = 0 } = part;
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
      const step = Math.sin(pace + x * 1.7) * stride;
      const local = ([a, b, d]) => [a * cosTilt - b * sinTilt, a * sinTilt + b * cosTilt, d];
      for (const face of faces) {
        const normal = face.reduce(([a, b, d], v) => [a + v[0] / rx, b + v[1] / ry, d + v[2] / rz], [0, 0, 0]);
        const [nx, ny, nz] = local(normal);
        const facing = nz * c - nx * s;
        if (facing + .36 * ny < -.04) continue;
        let depth = 0;
        const points = face.map(([vx, vy, vz]) => {
          const [px, py, pz] = local([vx * rx, vy * ry, vz * rz]);
          const worldZ = origin.z + (pz + z + .23 * step) * c - (px + x) * s;
          const worldY = py + y + Math.max(0, step) * .12;
          depth += worldZ + .32 * worldY;
          return project(origin.x + (px + x) * c + (pz + z + .23 * step) * s, worldY, worldZ);
        });
        const light = (-.42 * (nx * c + nz * s) + .75 * ny + .52 * facing) / Math.hypot(nx, ny, nz);
        queue.push({ points, depth, light: clamp(.75 + .30 * light, .47, 1.05), color: typeof color === 'function' ? color(face[0][1], face[1][1]) : color });
      }
    }
  }

  function draw(walking = false) {
    if (!active || !resize()) return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    ring(goal.x, goal.z, .52, '#ffd85b60', '#fff0a9');
    ring(goal.x, goal.z, .35, '#19263562');
    ring(player.x, player.z, .52, '#131e384e');
    if (destination) ring(destination.x, destination.z, .29, '#eff9fd5e', '#ffffff');
    const queue = [];
    const ballColor = (top, bottom) => bottom >= .17 ? '#f05045' : top < -.17 ? '#edf4ff' : '#27344e';
    addFaces(queue, [{ x: 0, y: .64, z: 0, rx: .32, ry: .32, rz: .32, color: ballColor }], goal, 0, 0, ballSphere);
    addFaces(queue, [{ x: 0, y: .64, z: .30, rx: .105, ry: .105, rz: .062, color: '#243651' },
      { x: 0, y: .64, z: .35, rx: .065, ry: .065, rz: .039, color: '#f5f9ff' }], goal, 0, 0);
    addFaces(queue, model, player, heading, walking && !reducedMotion.matches ? gait : 0);
    queue.sort((a, b) => a.depth - b.depth);
    for (const { points, light, color } of queue) {
      const rgb = Number.parseInt(color.slice(1), 16);
      const tone = shift => Math.min(255, Math.round(((rgb >> shift) & 255) * light));
      context.fillStyle = context.strokeStyle = `rgb(${tone(16)},${tone(8)},${tone(0)})`;
      context.lineWidth = .7;
      context.beginPath();
      context.moveTo(...points[0]);
      for (const point of points.slice(1)) context.lineTo(...point);
      context.closePath();
      context.fill();
      context.stroke();
    }
  }

  function tick(now) {
    frame = 0;
    if (!active) return;
    const dt = previous ? Math.min((now - previous) / 1000, .043) : 1 / 60;
    previous = now;
    let dx = 0;
    let dz = 0;
    for (const key of held) {
      dx += adventureDirections[key][0];
      dz += adventureDirections[key][1];
    }
    if (dx || dz) destination = toGround(player.x + dx, player.z + dz);
    if (!destination) return;
    dx = destination.x - player.x;
    dz = destination.z - player.z;
    const distance = Math.hypot(dx, dz);
    if (distance > .012) {
      const step = Math.min(distance, 4.1 * dt);
      player = { x: player.x + dx * step / distance, z: player.z + dz * step / distance };
      const turn = Math.atan2(dx, dz) - heading;
      heading += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 18);
      gait += step * 10;
    }
    if (near(player, goal) < .56) {
      stop();
      onReach();
      return;
    }
    if (distance <= .012) {
      destination = null;
      previous = 0;
      describePosition();
      draw();
      return;
    }
    draw(true);
    frame = requestAnimationFrame(tick);
  }
  function walk(target) {
    destination = target;
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function nudge(key) {
    if (!active) return;
    const [dx, dz] = adventureDirections[key];
    const from = destination || player;
    walk(toGround(from.x + dx * .82, from.z + dz * .82));
  }
  function keyDown(key) {
    if (!active) return;
    if (!held.has(key)) nudge(key);
    held.add(key);
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function keyUp(key) {
    if (!held.delete(key) || held.size || !destination) return;
    const [dx, dz] = adventureDirections[key];
    walk(toGround(player.x + dx * .32, player.z + dz * .32));
  }
  canvas.addEventListener('click', event => {
    if (!active) return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const [ballX, ballY] = project(goal.x, .55, goal.z);
    if (Math.hypot(x - ballX, y - ballY) <= Math.max(22, scale * perspective(goal.z) * .46)) {
      walk(goal);
      return;
    }
    const offset = clamp(y - height * .64, -height * .29, height * .30);
    const z = clamp(offset / (height * .091 + offset * .095), -2.5, 2.5);
    walk(toGround((x - width / 2) / (scale * perspective(z)), z));
  });
  new ResizeObserver(() => draw()).observe(canvas);
  window.addEventListener('blur', () => {
    if (!held.size) return;
    held.clear();
    destination = null;
    previous = 0;
    draw();
  });
  return { reset, start, stop, nudge, keyDown, keyUp };
}
