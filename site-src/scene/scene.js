// The stack: frontend, APIs, data and events, with an LLM layer that arrives
// at the AI project section. Requests travel up and down as cyan packets.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, SphereGeometry,
  MeshStandardMaterial, MeshBasicMaterial, LineSegments, EdgesGeometry, LineBasicMaterial,
  BufferGeometry, Float32BufferAttribute, HemisphereLight, DirectionalLight, Color, Vector3,
} from 'three';

// Custom properties hold light-dark() pairs, so resolve each through a probe element.
const probe = document.createElement('span');
probe.style.display = 'none';
document.body.appendChild(probe);
const css = (name) => { probe.style.color = `var(${name})`; return getComputedStyle(probe).color; };
const lerp = (a, b, t) => a + (b - a) * t;

export function start(canvas, labelsEl, opts = {}) {
  const mobile = !!opts.mobile; // phones: lower resolution, fewer packets, turns on its own
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) {
    return false;
  }
  if (!renderer.getContext()) return false;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 100);
  const stack = new Group();
  scene.add(stack);

  const hemi = new HemisphereLight(0xffffff, 0x8aa4b8, 1.6);
  const sun = new DirectionalLight(0xffffff, 1.4);
  sun.position.set(6, 10, 4);
  scene.add(hemi, sun);

  const palette = {};
  const readPalette = () => {
    palette.panel = new Color(css('--panel'));
    palette.ink = new Color(css('--ink'));
    palette.accent = new Color(css('--accent'));
    palette.cyan = new Color(css('--cyan'));
    palette.line = new Color(css('--ink-3'));
  };
  readPalette();

  // Layers, bottom to top. y is the resting height; the LLM layer starts above and hidden.
  const defs = [
    { key: 'data', label: 'Data and events', y: 0, nodes: [[-1, -1], [0, -1], [1, -1], [-1, 1], [1, 1]] },
    { key: 'api', label: 'APIs', y: 1.25, nodes: [[-1, 0], [0, -1], [0, 1], [1, 0]] },
    { key: 'web', label: 'Frontend', y: 2.5, nodes: [[-1, -1], [1, -1], [0, 1]] },
    { key: 'llm', label: 'LLM layer', y: 3.75, nodes: [[0, 0], [-1, 1], [1, -1]] },
  ];
  const plateGeo = new BoxGeometry(3.6, 0.1, 3.6);
  const edgeGeo = new EdgesGeometry(plateGeo);
  const nodeGeo = new BoxGeometry(0.42, 0.32, 0.42);
  const layers = defs.map((d, i) => {
    const g = new Group();
    const plateMat = new MeshStandardMaterial({ color: palette.panel, transparent: true, opacity: 0.88, roughness: 0.6 });
    const plate = new Mesh(plateGeo, plateMat);
    const edgeMat = new LineBasicMaterial({ color: palette.accent, transparent: true, opacity: 0.45 });
    const edges = new LineSegments(edgeGeo, edgeMat);
    g.add(plate, edges);
    const nodeMat = new MeshStandardMaterial({ color: d.key === 'llm' ? palette.cyan : palette.accent, roughness: 0.45, transparent: true });
    const nodes = d.nodes.map(([x, z]) => {
      const m = new Mesh(nodeGeo, nodeMat);
      m.position.set(x * 1.05, 0.21, z * 1.05);
      g.add(m);
      return m;
    });
    g.position.y = d.y;
    stack.add(g);
    const label = document.createElement('span');
    label.textContent = d.label;
    labelsEl.appendChild(label);
    return { ...d, g, plateMat, edgeMat, nodeMat, nodes, label, show: d.key === 'llm' ? 0 : 1, focus: 0 };
  });

  // Links between nodes of neighbouring layers, as straight vertical-ish segments.
  const links = [];
  for (let i = 0; i < layers.length - 1; i++) {
    const lo = layers[i], hi = layers[i + 1];
    hi.nodes.forEach((n, j) => {
      const m = lo.nodes[(j * 2) % lo.nodes.length];
      links.push({ a: lo, an: m, b: hi, bn: n });
    });
  }
  const linkPos = new Float32Array(links.length * 6);
  const linkGeo = new BufferGeometry();
  linkGeo.setAttribute('position', new Float32BufferAttribute(linkPos, 3));
  const linkMat = new LineBasicMaterial({ color: palette.line, transparent: true, opacity: 0.5 });
  const linkLines = new LineSegments(linkGeo, linkMat);
  stack.add(linkLines);

  // Packets: some travel along links, some loop around the data layer like an event stream.
  const packetGeo = new SphereGeometry(mobile ? 0.09 : 0.075, mobile ? 8 : 12, mobile ? 6 : 8);
  const packetMat = new MeshBasicMaterial({ color: palette.cyan, transparent: true });
  const packets = [];
  for (let i = 0; i < (mobile ? 6 : 14); i++) {
    const m = new Mesh(packetGeo, packetMat);
    stack.add(m);
    packets.push({ m, link: links[i % links.length], t: Math.random(), speed: 0.25 + Math.random() * 0.25, up: i % 2 === 0 });
  }
  const stream = [];
  const nStream = mobile ? 3 : 6;
  for (let i = 0; i < nStream; i++) {
    const m = new Mesh(packetGeo, packetMat);
    stack.add(m);
    stream.push({ m, t: i / nStream });
  }

  const a = new Vector3(), b = new Vector3(), v = new Vector3();
  const nodeWorld = (layer, node, out) => out.set(node.position.x, layer.g.position.y + 0.37, node.position.z);

  // State driven by the page.
  const state = { section: 'top', progress: 0, px: 0, py: 0 };
  const view = { az: 0, el: 0, px: 0, py: 0 };
  const focusFor = { experience: 'api', project: 'llm', skills: 'all' };

  let w = 0, h = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (r.width === w && r.height === h) return;
    w = r.width; h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };

  const t0 = performance.now();
  let last = t0, running = true, paused = false, raf = 0;
  const frame = (now) => {
    raf = 0;
    if (!running || paused) return;
    const elapsed = (now - t0) / 1000;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    resize();
    const k = 1 - Math.pow(0.002, dt); // smooth follow, frame-rate independent

    const llmOn = (mobile && elapsed > 2.5) || state.section === 'project' || state.section === 'skills' || state.section === 'certs' || state.section === 'edu' || state.section === 'contact';
    const focus = focusFor[state.section] || '';
    layers.forEach((L) => {
      const showT = L.key === 'llm' ? (llmOn ? 1 : 0) : 1;
      L.show = lerp(L.show, showT, k * 0.6);
      const f = focus === 'all' || focus === L.key ? 1 : 0;
      L.focus = lerp(L.focus, f, k);
      L.g.position.y = L.y + (1 - L.show) * 1.6;
      L.g.visible = L.show > 0.01;
      L.plateMat.opacity = 0.88 * L.show;
      L.edgeMat.opacity = (0.35 + 0.65 * L.focus) * L.show;
      L.nodeMat.opacity = L.show;
      L.nodes.forEach((n) => n.scale.setScalar(1 + 0.18 * L.focus));
    });

    // Links follow the layers, and fade with the upper layer.
    links.forEach((l, i) => {
      nodeWorld(l.a, l.an, a); nodeWorld(l.b, l.bn, b);
      linkPos.set([a.x, a.y, a.z, b.x, b.y - 0.37, b.z], i * 6);
    });
    linkGeo.attributes.position.needsUpdate = true;

    packets.forEach((p) => {
      const l = p.link;
      const vis = Math.min(l.a.show, l.b.show);
      p.t += dt * p.speed * (1 + 0.8 * Math.max(l.a.focus, l.b.focus));
      if (p.t > 1) { p.t -= 1; p.up = !p.up; }
      nodeWorld(l.a, l.an, a); nodeWorld(l.b, l.bn, b);
      b.y -= 0.37;
      const t = p.up ? p.t : 1 - p.t;
      p.m.position.lerpVectors(a, b, t);
      p.m.visible = vis > 0.5;
    });
    const data = layers[0];
    stream.forEach((s) => {
      s.t = (s.t + dt * 0.08) % 1;
      const ang = s.t * Math.PI * 2;
      s.m.position.set(Math.cos(ang) * 1.55, data.g.position.y + 0.12, Math.sin(ang) * 1.55);
    });

    // Camera: slow turn with scroll, slight drift with the pointer.
    view.px = lerp(view.px, state.px, k);
    view.py = lerp(view.py, state.py, k);
    view.az = mobile ? 0.78 + elapsed * 0.12 : lerp(view.az, 0.78 + state.progress * 1.4 + view.px * 0.18, k);
    view.el = lerp(view.el, 0.5 - state.progress * 0.12 - view.py * 0.08, k);
    const r = 15.5 * Math.max(1, 0.85 / camera.aspect); // pull back on narrow canvases so the stack fits
    camera.position.set(Math.sin(view.az) * Math.cos(view.el) * r, 1.9 + Math.sin(view.el) * r, Math.cos(view.az) * Math.cos(view.el) * r);
    camera.lookAt(0, 1.75, 0);
    stack.rotation.y = Math.sin(now / 9000) * 0.06;

    renderer.render(scene, camera);

    // HTML labels pinned to each layer's front-left corner.
    layers.forEach((L) => {
      v.set(-1.8, L.g.position.y + 0.05, 1.8).applyMatrix4(stack.matrixWorld).project(camera);
      const lw = L.lw || (L.lw = L.label.offsetWidth + 2);
      const x = Math.max((v.x * 0.5 + 0.5) * w, lw + 8), y = (-v.y * 0.5 + 0.5) * h;
      L.label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-100%, -50%)`;
      L.label.style.opacity = (L.show * (0.55 + 0.45 * L.focus)).toFixed(2);
    });

    raf = requestAnimationFrame(frame);
  };

  const wake = () => { if (!raf && running && !paused) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    wake();
  });
  const recolor = () => {
    readPalette();
    layers.forEach((L) => {
      L.plateMat.color.copy(palette.panel);
      L.edgeMat.color.copy(palette.accent);
      L.nodeMat.color.copy(L.key === 'llm' ? palette.cyan : palette.accent);
    });
    linkMat.color.copy(palette.line);
    packetMat.color.copy(palette.cyan);
    wake();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolor);
  addEventListener('themechange', recolor);

  wake();
  return {
    set(next) { Object.assign(state, next); },
    pause(p) { paused = p; wake(); },
  };
}
