---
layout: default
title: Index
permalink: /
---
<div class="jumbotron index">
	<div class="heavens" aria-hidden="true"><canvas class="stars"></canvas><div class="sun"></div><div class="moon"></div><canvas class="clouds"></canvas></div>
	<div class="inner">
		<h1 class="ink">The original <span>all-op</span> Minecraft server.</h1>
		<p class="lead ink">Every player gets creative mode and operator commands. Build with WorldEdit, PvP/melee others, or just chill. <a href="{{ site.baseurl }}/info">Learn more »</a></p>
		<div class="server-status frame">
			<div class="server-status indicator"></div><p class="server-status text ink">Obtaining server status...</p> <button type="button" class="btn btn-mini refreshStatus" aria-label="Refresh server status" onclick="getServerStatus()"><i class="icon-refresh"></i></button>
		</div>
		<div class="server-ip">
			<label class="ink" for="server-address">In-game IP address:</label>
			<div class="input-append">
				<input type="text" id="server-address" value="play.tfreedom.org" readonly><button type="button" class="btn copy" onclick="copyAddress()"><i class="icon-paste"></i> <span>Copy</span></button>
			</div>
		</div>
		<a class="btn btn-large btn-danger joinBrowser" href="{{ site.baseurl }}/play/"><img src="{{ site.baseurl }}/assets/svg/cube_icon.svg" alt=""> Play in your browser »</a>
		<p class="disclaimer ink">Uses <a href="https://github.com/ClassiCube/ClassiCube" target="_blank">ClassiCube <i class="icon-external-link"></i></a>. By joining, you are subject to the <a href="{{ site.baseurl }}/info/rules">Conduct Policy</a>.</p>
		<a class="btn btn-large btn-success joinDiscord" href="{{ site.baseurl }}/discord/" target="_blank"><img src="{{ site.baseurl }}/assets/svg/discord_icon.svg" alt=""> Join our Discord server <i class="icon-external-link" style="margin-left:5px"></i></a>
		<p class="disclaimer ink">By joining, you are subject to the <a href="https://discord.com/terms" target="_blank">terms and conditions <i class="icon-external-link"></i></a> of Discord, Inc.</p>
		<div class="social-links">
			<a class="btn" href="https://github.com/tfreedomorg" target="_blank"><i class="icon-github-alt"></i> GitHub <i class="icon-external-link"></i></a>
			<div class="btn-group">
				<button type="button" class="btn dropdown-toggle" data-toggle="dropdown">More links <span class="caret"></span></button>
				<ul class="dropdown-menu">
					<li><a href="{{ site.baseurl }}/pmc/" target="_blank">Planet Minecraft <i class="icon-external-link"></i></a></li>
				</ul>
			</div>
		</div>
	</div>
	<div class="scenery">
		<img class="scene scene-day" src="{{ site.baseurl }}/assets/svg/scene-day.svg" alt="A stone path lined with lamp posts and flowers, leading to the horizon">
		<img class="scene scene-night" src="{{ site.baseurl }}/assets/svg/scene-night.svg" alt="">
		<img class="scene scene-dusk" src="{{ site.baseurl }}/assets/svg/scene-dusk.svg" alt="">
	</div>
</div>
<script src="{{ site.baseurl }}/assets/js/sky.js"></script>
<!-- Server status -->
<script>
function getServerStatus() {
	const statusIndicator = document.querySelector('.server-status.indicator');
	const statusText = document.querySelector('.server-status.text');
	const refreshIcon = document.querySelector('.refreshStatus > i');
	statusIndicator.classList.remove('online', 'offline');
	statusText.innerHTML = 'Obtaining server status...';
	refreshIcon.classList.add('icon-spin');
	MinecraftAPI.getServerStatus('play.tfreedom.org', function (error, server) {
		refreshIcon.classList.remove('icon-spin');
		if (error) {
			statusIndicator.classList.add('offline');
			statusText.innerHTML = 'Unable to obtain server status.';
			return;
		}
		statusIndicator.classList.add(server.online ? 'online' : 'offline');
		let text = 'The server is currently <b>' + (server.online ? 'online' : 'offline') + '</b>';
		if (server.online && server.players.now) text += ' with ' + parseInt(server.players.now) + ' player' + (server.players.now > 1 ? 's' : '');
		statusText.innerHTML = text + '.';
	});
}
getServerStatus();
</script>
<!-- Copy button -->
<script>
function copyAddress() {
	const address = document.getElementById('server-address');
	const button = document.querySelector('.btn.copy');
	address.select();
	if (navigator.clipboard) navigator.clipboard.writeText(address.value);
	else document.execCommand('copy'); // pages served without https
	button.classList.add('active');
	button.querySelector('span').textContent = 'Copied';
	setTimeout(() => {
		button.classList.remove('active');
		button.querySelector('span').textContent = 'Copy';
	}, 1500);
}
</script>
