---
layout: support
title: About the server
permalink: /info/
---
TotalFreedom is a free-form, sandbox Minecraft server where every player can use creative-mode features and commands.  Upon joining the server, new players are immediately given "total freedom" to do whatever they want—whether it be to build using WorldEdit commands, PvP/melee using Essentials, or even just for the sake of goofing around.  TotalFreedom provides a no-frills, do-what-you-want experience for those who would prefer to "think outside of the box," if you will.

That being said, "total freedom" does not, by any means, translate to "total anarchy."  If you attempt to grief or otherwise disrupt players on the server, sanctions to include temporary banning are in play.  All players are equal with the same "operator" privileges, however regular players can be accorded admin status by positively contributing to the server.  Positive contributions include producing fantastic builds that get saved for use in our sandbox "flat" world, assisting the server admins in dealing with griefers, and/or cleaning up their messes (e.g. spawn destruction), assisting new players, keeping the server free of lag, and so on and so forth.

The IP address of the server is **play.tfreedom.org**.  The server's features are fully upgraded to the Minecraft server version **{{ site.mc_version }}**.  In addition, the server does not require for players to own a Minecraft account.

### Supported clients
Players may join the server with any version of Minecraft: Java Edition from Classic 0.30 up to {{ site.mc_version }} using the vanilla Java client (port 25565).  However, client versions below 1.7.2 will not be able to authenticate with Mojang, and will be placed in offline mode.

Players may also join the server with the latest version of Minecraft using the Bedrock Edition client (port 19132).  Please note that Bedrock support is still considered experimental.  Finally, players may also join the server from within their browsers using the ClassiCube and Eaglercraft clients (using the websocket address **wss://play.tfreedom.org**).

### How authentication works
The primary server address (play.tfreedom.org) is served as "premium", meaning that players who are playing in online mode will go through the Mojang authentication process.  However, TotalFreedom is also a "cracked" server, which means that you may play on the server while in offline mode (no authentication).

Offline mode players may not impersonate the usernames of players who own their account, because premium usernames are still authenticated upon login.  It is possible to log in using a premium username, however you will be automatically renamed so as to avoid impersonating that user.  This allows for "partial online mode" status, where some players are protected by authentication without preventing offline mode players from joining.

Offline mode players are encouraged to "register" their usernames using the command `/register <password>`, which allows for you to select a password that you will use in order to "login" to that account after joining the server, using the command `/login <password>`.  This helps protect an account that would otherwise have no form of authentication because the username does not belong to a premium account.

### About admins
Admins (short for administrators) are trusted members of the TotalFreedom community given special permissions to help moderate the server according to the [Conduct Policy]({{ site.baseurl }}/info/rules).

There are primarily two types of admin ranks, Super Admins and Senior Admins.  Super Admins have the ability to op themselves (or everyone), mute, kick, freeze, smite and ban.  Senior Admins can stop, start, backup, clean and restore the server.  They have access to all Super Admin commands and have the ability to use console commands as well.  You should listen to admins when they ask you to.

### Commands
This server runs a unique set of plugins, some of which were modified and created specifically for this server, such as [TotalFreedomMod].  Because of this, we have a few commands available you won't see anywhere else.  You can always type `/help <command>` to get help for a specific server command.

#### Saving and loading builds with WorldEdit
Due to the immense and immediate world changing capabilities of the plugins this server runs, and the influence of frequent griefing, the server is frequently reset and restored to a default saved map.  **All builds and user inventories should be treated as temporary unless you save them using WorldEdit.**

To save your builds (i.e. create a WorldEdit schematic), first use the `//wand` tool to select the bounds of your build (i.e. the opposite corners of your build).  Then, type `//copy` to place your build on the clipboard, and type `//schem save nameofbuild` to save your build (replacing `nameofbuild` with a unique name of your own).

To load a schematic back into the world, do `//schem load nameofbuild` while standing in the desired location, and then `//paste`.

### External resources
We frequently change and update the plugins that run on this server.  You can see what is currently running by typing `/plugins`.  If you are not familiar with the operation of a plugin, you are encouraged to look it up on Google and read its documentation in order to fully understand it.  Below you will find resources to help you with our core set of plugins.

#### FastAsyncWorldEdit
- <a href="https://intellectualsites.gitbook.io/fastasyncworldedit/features/main-commands-and-permissions" target="_blank">FAWE Command Reference <i class="icon-external-link"></i></a>
- <a href="https://worldedit.enginehub.org/en/latest/quickstart/" target="_blank">WorldEdit Quickstart Guide <i class="icon-external-link"></i></a>
- <a href="https://hythost.com/guides/worldedit-commands" target="_blank">WorldEdit Cheatsheet <i class="icon-external-link"></i></a>

#### EssentialsX
- <a href="https://essentialsx.net/commands" target="_blank">EssentialsX Command Reference <i class="icon-external-link"></i></a>
- <a href="http://ess.khhq.net/wiki/Sign_Tutorial" target="_blank">Essentials Sign Tutorial <i class="icon-external-link"></i></a>
