---
layout: support
title: About the server
permalink: /info/
---
TotalFreedom is a free-form, sandbox Minecraft server where every player can use creative-mode features and commands.  Upon joining the server, new players are immediately given "total freedom" to do whatever they want—whether it be to build using WorldEdit commands, PvP/melee using Essentials, or even just for the sake of goofing around.  TotalFreedom provides a no-frills, do-what-you-want experience for those who would prefer to "think outside of the box," if you will.

That being said, "total freedom" does not, by any means, translate to "total anarchy."  If you attempt to grief or otherwise disrupt players on the server, sanctions to include temporary banning are in play.  All players are equal with the same "operator" privileges, however regular players can be accorded admin status by positively contributing to the server.  Positive contributions include producing fantastic builds that get saved for use in our sandbox "flat" world, assisting the server admins in dealing with griefers, and/or cleaning up their messes (e.g. spawn destruction), assisting new players, keeping the server free of lag, and so on and so forth.

The IP address of the server is **play.tfreedom.org**.  The server's features are fully upgraded to the Minecraft server version **{{ site.mc_version }}**.  In addition, the server does not require for players to own a Minecraft account.

### How authentication works
The primary server address (play.tfreedom.org) is served as "premium", meaning that players who are playing in online mode will go through the Mojang authentication process.  However, TotalFreedom is also a "cracked" server, which means that you may play on the server while in offline mode (no authentication).

Offline mode players may not impersonate the usernames of players who own their account, because premium usernames are still authenticated upon login.  It is possible to log in using a premium username, however you will be automatically renamed so as to avoid impersonating that user.  This allows for "partial online mode" status, where some players are protected by authentication without preventing offline mode players from joining.

Offline mode players are encouraged to "register" their usernames using the command `/register <password>`, which allows for you to select a password that you will use in order to "login" to that account after joining the server, using the command `/login <password>`.  This helps protect an account that would otherwise have no form of authentication because the username does not belong to a premium account.

### Supported clients
Players may join the server with any version of Minecraft: Java Edition from Classic 0.30 up to {{ site.mc_version }} using the vanilla Java client (port 25565).  However, client versions below 1.7.2 will not be able to authenticate with Mojang, and will be placed in offline mode.

Players may also join the server with the latest version of Minecraft using the Bedrock Edition client (port 19132).  Please note that Bedrock support is still considered experimental.  Finally, players may also join the server from within their browsers using the ClassiCube and Eaglercraft clients (using the WebSocket address **wss://play.tfreedom.org**).

### About admins
Admins (short for administrators) are trusted members of the TotalFreedom community given special permissions to help moderate the server according to the [Conduct Policy]({{ site.baseurl }}/info/rules).

There are primarily two types of admin ranks, Super Admins and Senior Admins.  Super Admins have the ability to op themselves (or everyone), mute, kick, freeze, smite and ban.  Senior Admins can stop, start, backup, clean and restore the server.  They have access to all Super Admin commands and have the ability to use console commands as well.  You should listen to admins when they ask you to.

### Server help

#### Saving and loading builds with WorldEdit
Due to the immense and immediate world changing capabilities of the plugins this server runs, and the influence of frequent griefing, the server is frequently reset and restored to a default saved map.  Except as arranged with the server owner (markbyron), **all builds, experiments, and user inventories are temporary unless you save them using WorldEdit**.

To save your builds (i.e. create a WorldEdit schematic), first use the `//wand` tool to select the bounds of your build (i.e. the opposite corners of your build, see the <a href="https://web.archive.org/web/20130711051648mp_/http://wiki.sk89q.com/wiki/WorldEdit/Quick_start" target="_blank">WorldEdit Quickstart Guide <i class="icon-external-link"></i></a> for help).  Then, type `//copy` to place your build on the clipboard, and type `//schem save nameofbuild` to save your build (replacing `nameofbuild` with a unique name of your own).

To load a schematic back into the world, do `//schem load nameofbuild`, and then `//paste`.

#### WorldEdit cautions
When using the WorldEdit plugin, avoid selecting a radius greater than 50 or an area greater than 25,000 blocks.  Selecting overly large numbers will typically lag and crash the server (which of course is a violation of the [Conduct Policy]({{ site.baseurl }}/info/rules)).  If you make a WorldEdit that accidentally causes destruction to the spawn or other player builds, you should immediately say `//undo`.  While accidents can happen, be responsible, and if you're just learning WorldEdit, test the commands in a remote part of the map far away from any other builds.

#### Getting OP'd
When you join the server, in order to use the full set of commands you must be "opped".  Simply request an admin give you OP permissions.  Without OP, you default to creative mode and may obtain any inventory item.

#### Vanilla server
If CraftBukkit (the software this server runs on) is unavailable due to a recent Minecraft software change, we will be forced to use the standard Minecraft server software.  As the standard server software is extremely limited, we can only give ops to existing admins and other players will be given creative mode by default.

A limited set of commands work with the vanilla server, for more information see <a href="https://web.archive.org/web/20130711051648mp_/http://www.minecraftwiki.net/wiki/SMP_Server_commands" target="_blank">Vanilla Server Commands <i class="icon-external-link"></i></a>.

#### Flatlands
This server features an additional flat-land building world which is very useful for building intricate creations.  You can access this world by typing `/flatlands`, and you can get back to the main world by typing `/flatlands` again.

#### Nether and "The End"
You can use standard portals to access the Nether, but the End world has been temporarily disabled due to crash exploitation.

#### Gamemodes
You are free to either use creative or survival mode on the server.  For creative, type `/creative`.  For survival, type `/survival`.

#### Other plugins
As Minecraft is continually updated, there is no guarantee that the mods and plugins will continue to function or that the developers will fix them when Minecraft is updated.  We will do our best to update or replace mods and plugins as needed.  If you have suggestions, please send a message to markbyron.

If you create mods yourself or know of other mods that you'd like to see here, let markbyron know!

### Exclusive commands
This server runs a unique set of plugins, some of which were modified and created specifically for this server.  Because of this, we have a few commands available you won't see anywhere else:

- `/nicknyan`: Use this as a replacement to the `/nick` command to have a rainbowlicious display name!
- `/radar`: Prints the people nearby in your current world.
- Various additional admin commands, if you need them, ask a senior admin for help.

You can always type `/help <command>` to get help for a specific server command.

### External resources
We frequently change and update the plugins that run on this server.  You can see what is currently running by typing `/plugins`.  If you are not familiar with the operation of a plugin, you are encouraged to look it up on Google and read its documentation in order to fully understand it.  Below you will find resources to help you with our core set of plugins.

#### WorldEdit: An in-game map editor
- <a href="https://web.archive.org/web/20130711051648mp_/http://wiki.sk89q.com/wiki/WorldEdit/Reference" target="_blank">WorldEdit Command Reference <i class="icon-external-link"></i></a>
- <a href="https://web.archive.org/web/20130711051648mp_/http://wiki.sk89q.com/wiki/WorldEdit/Quick_start" target="_blank">WorldEdit Quickstart Guide <i class="icon-external-link"></i></a>
- <a href="https://web.archive.org/web/20130711051648mp_/http://cloud.github.com/downloads/sk89q/worldedit/worldedit_ref_rev6.pdf" target="_blank">WorldEdit Cheatsheet <i class="icon-external-link"></i></a>

#### Essentials: Various server commands
- <a href="https://web.archive.org/web/20130711051648mp_/http://ess.khhq.net/wiki/Command_Reference" target="_blank">Essentials Command Reference <i class="icon-external-link"></i></a>
- <a href="https://web.archive.org/web/20130711051648mp_/http://ess.khhq.net/wiki/Sign_Tutorial" target="_blank">Essentials Sign Tutorial <i class="icon-external-link"></i></a>
