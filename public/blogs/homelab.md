---
title: a gaming laptop pretending to be a datacenter
date: dec 03, 2026
subtitle: ubuntu server, cloudflared, a vpc wireguard, and a pile of docker containers on a lenovo ideapad
---

the homelab is not a rack. it is a lenovo ideapad gaming 3 (15arh05) sitting somewhere it can stay warm: amd ryzen 5 4600h, nvidia gtx 1650-class gpu, and ubuntu server as the only ui i actually use.

a budget gaming laptop is a strange server. it has fans, a screen i never look at, and just enough cores to run a small town of containers. i did not buy it to be infrastructure. it became infrastructure because it was already on, already networked, and already loud enough that one more daemon would not change the vibe.

## the front door

nothing on this machine is port-forwarded in the romantic 2014 sense. cloudflared is the front door: tunnels out, services stay in, and the public internet never gets a raw ip to knock on.

that is the whole security model for http, plus the usual ubuntu hygiene. if a container needs a browser, it goes through cloudflare. if it does not, it stays on the lan and portainer is enough.

## the other front door

cloudflared is for services. wireguard is for me.

there is a small vpc somewhere that runs a wireguard endpoint. when i am away from the laptop and in the mood to actually sit on the homelab — ssh, lan dns, a container that never deserved a public hostname — i connect there instead of punching holes in the home router. the vpc is the stable public peer; the ideapad is the private thing it can reach.

the same tunnel is also a little privacy valve for browsing. cafe wifi, random networks, the days i do not want my traffic wearing the local isp's face: bring up wireguard, send it out through the vpc, get on with it. not a manifesto. just a quieter default when i want one.

two doors, two jobs. cloudflare for the apps. wireguard for the operator.

## what is actually running

everything lives in docker. portainer is the control plane because i would rather click a stack than pretend i enjoy writing compose from memory at 1am.

the current town:

- **filebrowser** — a filesystem with a face. backups, dumps, and files i do not want to scp.
- **nextcloud** + **mariadb** — the closest thing this laptop has to a personal cloud. photos, notes, the boring important stuff.
- **minio** — s3-shaped object storage for things that should not live in nextcloud's personality.
- **postgres 15** — the generic database that every other idea eventually asks for.
- **shurl** — my url shortener, the same one linked from this site. it is nicer when the short links come from a box i can kick.
- **opengist** — git snippets without the gravity of a full forge. paste, clone, move on.
- **grafana** + **loki** + **promtail** — logs and graphs so i can watch the laptop watch itself. vanity metrics, disk, and the occasional "why is this 90°c".
- **jenkins** — builds and pipelines, with an ssh agent for the jobs that need a shell on the box.
- **portainer** — because the previous bullets would be a worse evening without it.

## why this shape

i do not want a cloud bill for filebrowser. i do not want a vps for a url shortener i already wrote. the ideapad is paid for, the electricity is already in the rent, and cloudflared means i can reach the stack from bangalore or from kashmir without opening the home router like a museum.

the gpu is mostly unemployed. that is fine. the ryzen 5 is the worker; docker is the org chart; ubuntu server is the quiet that makes the rest possible.

## the honest part

this is not high availability. if the laptop sleeps, the "cloud" sleeps. if the power cuts, nextcloud becomes a memory. that is the contract. a homelab should feel like a workshop, not like aws with worse uptime and more guilt.

when a container is healthy, i leave it alone. when it is not, i have logs. that is the entire operations handbook.
