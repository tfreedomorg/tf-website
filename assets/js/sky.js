(function () {
	const START = 132; // time of day the page opens on, in ticks: just after sunrise, with the sun sitting under the buttons
	const SPEED = 1.5; // 1 is the game's own speed (a day in 20 minutes)
	const EMPTY_SPEED = 6; // by day, while the sun is out of view
	const TICKS_PER_SECOND = 20, DAY = 24000;
	const FPS = 30;

	const sky = document.querySelector('.jumbotron.index');
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	let time = START, rate = SPEED;

	const CAM = { w: 720, h: 372, cx: 358.8, cy: 123.5, f: 356.3, pitch: Math.atan((147 - 123.5) / 356.3) };
	const SKY = [144, 183, 255], DARK = [4, 6, 14], HAZE = { day: [192, 216, 255], night: [12, 14, 24], dusk: [210, 146, 112] };
	const image = sky.querySelector('.scenery'), dayLayer = sky.querySelector('.scene-day'), nightLayer = sky.querySelector('.scene-night'), duskLayer = sky.querySelector('.scene-dusk');
	const sun = sky.querySelector('.sun'), moon = sky.querySelector('.moon'), canvas = sky.querySelector('.stars'), g = canvas.getContext('2d');
	const cloudCanvas = sky.querySelector('.clouds'), cg = cloudCanvas.getContext('2d');
	const words = Array.from(sky.querySelectorAll('h1, .lead, .server-status.text, .server-ip label, .disclaimer'));
	const address = sky.querySelector('.server-ip label'), buttons = sky.querySelectorAll('.refreshStatus, .copy, .social-links .btn');
	const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), clamp = (v) => Math.min(1, Math.max(0, v));

	const stars = [];
	for (let i = 0; i < 4500; i++) {
		const x = Math.random() * 2 - 1, y = Math.random() * 2 - 1, z = Math.random() * 2 - 1, r = x * x + y * y + z * z;
		if (r >= 1 || r < 0.01) continue;
		const k = 1 / Math.sqrt(r);
		stars.push({ x: x * k, y: y * k, z: z * k, size: 0.003 + Math.random() * 0.002, spin: Math.random() * Math.PI, glow: 0.55 + Math.random() * 0.45 });
	}

	const CLOUD = { size: 12, thick: 5, height: 270, drift: 1.8 };
	const cloudSeed = Math.floor(Math.random() * 2 ** 32);
	function randomAt(a, b) { // always the same number for the same place
		let h = cloudSeed ^ Math.imul(a, 374761393) ^ Math.imul(b, 668265263);
		h = Math.imul(h ^ (h >>> 15), 2246822519);
		h = Math.imul(h ^ (h >>> 13), 3266489917);
		return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
	}
	function hills(x, z) {
		const a = Math.floor(x), b = Math.floor(z), u = x - a, w = z - b;
		return (randomAt(a, b) * (1 - u) + randomAt(a + 1, b) * u) * (1 - w) + (randomAt(a, b + 1) * (1 - u) + randomAt(a + 1, b + 1) * u) * w;
	}
	const isCloud = (i, k) => hills(i / 4, k / 4) * 0.6 + hills(i / 2 + 5000, k / 2) * 0.4 > 0.58;
	let drifted = 0, cloudShades = [];

	// Lines the camera up with the scenery, and notes where the words are
	let view = null, areas = [];
	function measure() {
		const W = sky.clientWidth, top = image.offsetTop, scale = Math.max(W / CAM.w, image.clientHeight / CAM.h);
		const dpr = Math.min(window.devicePixelRatio || 1, 2), H = Math.ceil(top + 150 * scale);
		view = { W, H, dpr, f: CAM.f * scale, cx: (W - CAM.w * scale) / 2 + CAM.cx * scale, cy: top + CAM.cy * scale };
		canvas.width = Math.round(W * dpr);
		canvas.height = Math.round(H * dpr);
		canvas.style.width = W + 'px';
		canvas.style.height = H + 'px';
		view.cloudH = Math.round(top * 0.6); // clouds keep to the top of the sky
		cloudCanvas.width = canvas.width;
		cloudCanvas.height = Math.round(view.cloudH * dpr);
		cloudCanvas.style.width = W + 'px';
		cloudCanvas.style.height = view.cloudH + 'px';
		const o = sky.getBoundingClientRect();
		areas = words.map((el) => {
			const r = document.createRange();
			r.selectNodeContents(el);
			const b = r.getBoundingClientRect();
			return { left: b.left - o.left - 4, top: b.top - o.top, right: b.right - o.left + 4, bottom: b.bottom - o.top };
		});
	}
	function clear(x, y) {
		return Math.min(...areas.map((b) => Math.max(b.left - x, x - b.right, b.top - y, y - b.bottom, 0)));
	}

	function turn(t) {
		const f = (((t / DAY - 0.25) % 1) + 1) % 1;
		return f + ((1 - (Math.cos(f * Math.PI) + 1) / 2) - f) / 3;
	}
	function light(cos) {
		const night = 1 - clamp(cos * 2 + 0.5);
		const glow = Math.abs(cos) <= 0.4 ? Math.pow(1 - (1 - Math.sin((cos / 0.8 + 0.5) * Math.PI)) * 0.99, 2) : 0;
		return { night, glow };
	}
	function colourAt(degrees, l) {
		const high = mix(SKY, DARK, l.night), low = mix(mix(HAZE.day, HAZE.night, l.night), HAZE.dusk, l.glow);
		return mix(low, high, 1 - Math.pow(1 - clamp(degrees / 34), 2.2));
	}
	const rowOf = (degrees) => view.cy - view.f * Math.tan(degrees * Math.PI / 180 - CAM.pitch);
	const degreesOf = (y) => (Math.atan((view.cy - y) / view.f) + CAM.pitch) * 180 / Math.PI;
	function luminance(colour) {
		const [r, g, b] = colour.map((n) => (n /= 255) <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4));
		return 0.2126 * r + 0.7152 * g + 0.0722 * b;
	}

	function paint(l) {
		const stops = [60, 34, 28, 22, 17, 13, 9, 6, 3, 0].map((d) => 'rgb(' + colourAt(d, l).map(Math.round) + ') ' + rowOf(d).toFixed(1) + 'px');
		sky.style.background = 'linear-gradient(' + stops.join(',') + ')';
		dayLayer.style.visibility = l.night > 0.995 ? 'hidden' : ''; // stops daylight edges showing through at night
		nightLayer.style.opacity = l.night.toFixed(3);
		duskLayer.style.opacity = l.glow.toFixed(3);
		words.forEach((el, i) => {
			const behind = [areas[i].top, areas[i].bottom].map((y) => luminance(colourAt(degreesOf(y), l)));
			const white = 1.05 / (Math.max(...behind) + 0.05), black = (Math.min(...behind) + 0.05) / 0.05, isBlack = el.classList.contains('ink');
			if (isBlack ? white > black * 1.02 : black > white * 1.02) el.classList.toggle('ink');
		});
		buttons.forEach((el) => el.classList.toggle('btn-inverse', !address.classList.contains('ink')));
	}
	function paintClouds(l) {
		const behind = mix(SKY, DARK, l.night), tint = mix([255, 255, 255], [84, 92, 120], l.night), bright = luminance(behind);
		let strength = 0.85 * clamp((bright - 0.19) / 0.12);
		if (bright < 0.165) {
			let low = 0, high = 0.5;
			for (let i = 0; i < 12; i++) {
				const middle = (low + high) / 2;
				if (luminance(mix(behind, tint, middle)) < 0.165) low = middle;
				else high = middle;
			}
			strength = low;
		}
		cloudCanvas.style.opacity = strength.toFixed(3);
		cloudShades = [0.92, 0.96, 1].map((shade) => 'rgb(' + tint.map((v) => Math.round(v * shade)) + ')');
	}
	function drawClouds() {
		const { size, thick, height } = CLOUD, cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch), scale = view.dpr;
		const point = (x, y, z) => {
			const depth = z * cp + y * sp;
			return [(view.cx + view.f * x / depth) * scale, (view.cy - view.f * (y * cp - z * sp) / depth) * scale];
		};
		const face = (shade, ...corners) => {
			cg.fillStyle = cg.strokeStyle = cloudShades[shade];
			cg.beginPath();
			corners.forEach((c, i) => cg[i ? 'lineTo' : 'moveTo'](...point(...c)));
			cg.closePath();
			cg.fill();
			cg.stroke(); // hides the hairlines between neighbours
		};
		cg.clearRect(0, 0, cloudCanvas.width, cloudCanvas.height);
		const aheadAt = (y) => height / Math.tan(degreesOf(y) * Math.PI / 180);
		const first = Math.floor(aheadAt(0) / size) - 1, last = Math.ceil(aheadAt(view.cloudH) / size);
		for (let k = last; k >= first; k--) {
			const near = k * size, far = near + size, reach = (far * cp + height * sp) * view.W / view.f * 0.55;
			for (let i = Math.floor((-reach - drifted) / size) - 1; i * size + drifted < reach; i++) {
				if (!isCloud(i, k)) continue;
				const left = i * size + drifted, right = left + size, y = height, top = height + thick;
				if (left > 0 && !isCloud(i - 1, k)) face(1, [left, y, near], [left, y, far], [left, top, far], [left, top, near]);
				if (right < 0 && !isCloud(i + 1, k)) face(1, [right, y, near], [right, y, far], [right, top, far], [right, top, near]);
				if (!isCloud(i, k - 1)) face(2, [left, y, near], [right, y, near], [right, top, near], [left, top, near]);
				face(0, [left, y, near], [right, y, near], [right, y, far], [left, y, far]);
			}
		}
	}
	function place(el, up, ahead, size) {
		const angle = Math.atan2(up, ahead) - CAM.pitch;
		if (ahead < 0.05 || angle > 1.25 || angle < -0.35) {
			el.style.visibility = 'hidden';
			return null;
		}
		const y = view.cy - view.f * Math.tan(angle), width = view.f * size / Math.cos(angle);
		el.style.visibility = 'visible';
		el.style.transform = 'translate3d(' + view.cx.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + (width / 100).toFixed(4) + ')';
		return { y, r: width / 2 };
	}
	let starry = false;
	function drawStars(cos, sin) {
		const s = clamp(0.75 - cos * 2), shine = s * s * 0.9, cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch);
		if (shine < 0.01 && !starry) return;
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.clearRect(0, 0, canvas.width, canvas.height);
		starry = shine >= 0.01;
		if (!starry) return;
		g.fillStyle = '#fff';
		for (const star of stars) {
			const y = star.y * cos + star.z * sin, z = star.z * cos - star.y * sin, yc = y * cp - z * sp, zc = z * cp + y * sp;
			if (zc < 0.1 || y < 0) continue;
			const px = view.cx + view.f * star.x / zc, py = view.cy - view.f * yc / zc;
			if (px < 0 || px > view.W || py < 0 || py > view.H) continue;
			const alpha = shine * star.glow * clamp(y / 0.22) * clamp(clear(px, py) / 12); // fades near the horizon and the words
			if (alpha < 0.02) continue;
			const size = Math.max(1.5, view.f * star.size / zc) * view.dpr, c = Math.cos(star.spin), w = Math.sin(star.spin);
			g.globalAlpha = alpha;
			g.setTransform(c, w, -w, c, px * view.dpr, py * view.dpr);
			g.fillRect(-size / 2, -size / 2, size, size);
		}
	}
	function draw(repaint) {
		const angle = turn(time) * 2 * Math.PI, cos = Math.cos(angle), sin = Math.sin(angle);
		const l = light(cos);
		if (repaint) {
			paint(l);
			paintClouds(l);
		}
		const s = place(sun, cos, -sin, 0.152), m = place(moon, -cos, sin, 0.105);
		if (m) moon.style.opacity = (0.3 + 0.7 * clamp((clear(view.cx, m.y) - m.r) / 24)).toFixed(3);
		drawStars(cos, sin);
		empty = !starry && !(s && s.y + s.r * 3 > 0); // with some room for its glow
		drawClouds();
	}

	let frame = 0, last = 0, painted = 0, seen = true, empty = false;
	function step(now) {
		frame = 0;
		if (calm.matches || !seen) return;
		if (last && now - last < 1000 / FPS - 4) {
			frame = requestAnimationFrame(step);
			return;
		}
		const seconds = last ? Math.min(now - last, 100) / 1000 : 0;
		rate += ((empty ? EMPTY_SPEED : SPEED) - rate) * Math.min(1, seconds * 2); // eases between the two speeds
		time = (time + seconds * TICKS_PER_SECOND * rate) % DAY;
		drifted += seconds * CLOUD.drift;
		last = now;
		const repaint = now - painted > 200;
		if (repaint) painted = now;
		draw(repaint);
		frame = requestAnimationFrame(step);
	}
	function run() {
		if (frame) return;
		last = 0;
		frame = requestAnimationFrame(step);
	}
	function refresh() {
		measure();
		draw(true);
	}
	refresh();
	run();
	new ResizeObserver(refresh).observe(sky);
	new MutationObserver(refresh).observe(sky.querySelector('.server-status.text'), { childList: true });
	new IntersectionObserver((entries) => {
		seen = entries[entries.length - 1].isIntersecting;
		if (seen) run();
	}).observe(sky);
	calm.addEventListener('change', run);
	document.fonts.ready.then(refresh);
})();
