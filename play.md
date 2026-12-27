---
layout: default
title: Browser client
permalink: /play/
---
<div class="content browser-client">
	<ul class="breadcrumb">
		<li><a href="{{ site.baseurl }}/">Index</a> <span class="divider">/</span></li>
		<li class="active">Resources <span class="divider">/</span></li>
		<li class="active">Browser client</li>
	</ul>
	<form class="form-horizontal" novalidate>
		<div class="control-group">
			<label class="control-label" for="username">Pick a username</label>
			<div class="controls">
				<input type="text" id="username" pattern="[A-Za-z0-9_]{3,16}" maxlength="16" title="3 to 16 letters, numbers or underscores" autocomplete="nickname" autocapitalize="off" spellcheck="false">
				<p class="help-block">You will join the server in offline mode. If your name matches a premium user, it will be changed.</p>
				<label class="checkbox"><input type="checkbox" id="agree" autocomplete="off"> I am at least 13 years of age and will comply with the <a href="{{ site.baseurl }}/info/rules">Conduct Policy</a>.</label>
			</div>
		</div>
		<div class="form-actions">
			<button type="submit" class="btn btn-danger" autocomplete="off" disabled>Join the server »</button>
		</div>
	</form>
	<div class="screen"><canvas id="canvas" tabindex="-1" oncontextmenu="event.preventDefault()"></canvas></div>
	<p class="status" role="status"></p>
	<div class="controls-guide">
		<div class="key-groups">
			<ul class="unstyled">
				<li><kbd>T</kbd> <span>Chat</span></li>
				<li><kbd>TAB</kbd> <span>Player list</span></li>
				<li><kbd>F</kbd> <span>View distance</span></li>
				<li><kbd>ESC</kbd> <span>Menu</span></li>
			</ul>
			<ul class="unstyled">
				<li class="nav-header">Moving</li>
				<li><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <span>Move</span></li>
				<li><kbd>SPACE</kbd> <span>Jump</span></li>
				<li><kbd>SHIFT</kbd> <span>Go faster (hold)</span></li>
				<li><kbd>R</kbd> <span>Respawn</span></li>
			</ul>
			<ul class="unstyled">
				<li class="nav-header">Flying</li>
				<li><kbd>Z</kbd> <span>Toggle fly</span></li>
				<li><kbd>Q</kbd> <span>Fly up</span></li>
				<li><kbd>E</kbd> <span>Fly down</span></li>
				<li><kbd>X</kbd> <span>Toggle noclip</span></li>
			</ul>
			<ul class="unstyled">
				<li class="nav-header">Building</li>
				<li><kbd>B</kbd> <span>Choose a block</span></li>
				<li><kbd>1</kbd> – <kbd>9</kbd> <span>Switch blocks</span></li>
			</ul>
		</div>
	</div>
	<br>
	<h3>How does this work?</h3>
	<p><a href="https://github.com/ClassiCube/ClassiCube" target="_blank">ClassiCube <i class="icon-external-link"></i></a> is a custom Minecraft Classic compatible client written in C from scratch. Since the TotalFreedom server is compatible with the Classic protocol, ClassiCube can be used to play on the server in your browser over websockets. <a href="{{ site.baseurl }}/info/#how-authentication-works">Learn more »</a></p>
</div>
<script>
const BRIDGE = { address: 'play.tfreedom.org', port: '443' };
const client = document.querySelector('.browser-client');
const canvas = document.getElementById('canvas');
const username = document.getElementById('username');
var Module;
function resizeGameCanvas() {
	canvas.width = Math.round(canvas.clientWidth * devicePixelRatio);
	canvas.height = Math.round(canvas.clientHeight * devicePixelRatio);
}
function setStatus(text) {
	client.querySelector('.status').textContent = text;
}
function randomName() {
	const words = ['Yeeish', 'Yee', 'Yeer', 'Yeeler', 'Eagler', 'Eagl', 'Darver', 'Vool', 'Vigg', 'Deev', 'Yigg', 'Yeeg'];
	const word = () => words[Math.floor(Math.random() * words.length)];
	return word() + word() + Math.floor(100 + Math.random() * 900);
}
let defaultName = randomName();
try { defaultName = localStorage.getItem('username') || defaultName; } catch (e) {} // storage can be blocked
username.value = username.placeholder = defaultName;
document.getElementById('agree').addEventListener('change', function () {
	client.querySelector('form button').disabled = !this.checked;
});
client.querySelector('form').addEventListener('submit', function (event) {
	event.preventDefault();
	if (!username.value || !username.checkValidity()) username.value = defaultName;
	try { localStorage.setItem('username', username.value); } catch (e) {}
	username.blur();
	client.classList.add('playing');
	setStatus('');
	Module = {
		arguments: [username.value, '', BRIDGE.address, BRIDGE.port],
		canvas: canvas,
		preRun: [resizeGameCanvas],
		print: console.log,
		printErr: console.error,
		setStatus: function () {},
		postMainLoop: function () {
			if (!Browser.mainLoop.func) setTimeout(function () { location.reload(); }, 300);
		}
	};
	const script = document.createElement('script');
	script.src = '{{ site.baseurl }}/assets/classicube/ClassiCube.js';
	script.onerror = function () { client.classList.remove('playing'); setStatus('The client could not be loaded. Please try again.'); };
	document.body.appendChild(script);
});
</script>
