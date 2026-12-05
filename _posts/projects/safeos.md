---
title: 'SAFEOS GUARDIAN'
coverImage: '/assets/projects/safeos/safeos-watching-alert.png'
excerpt: "Open a web page on an old phone, tablet or laptop and it watches: motion and sound alerts, Lost and Found matching against your pet's photos, and on-device people and animal detection. Free and MIT-licensed."
date: '2026-04-05'
createdDate: '2026-03-25'
tags: 'ai,computer vision,tensorflowjs,privacy,offline,pwa,nextjs,ollama,open-source,monitoring'
featured: true
ogImage:
  url: '/assets/projects/safeos/safeos-card.jpg'
---

<a href="https://safeos.sh" style="text-align: center" target="_blank" rel="noopener" class="md-link">safeos.sh</a>

<a href="https://github.com/framerslab/safeos" style="text-align: center" target="_blank" rel="noopener" class="md-link">GitHub</a>

SafeOS Guardian turns an old phone, tablet or laptop into a camera that watches a room. Open [safeos.sh](https://safeos.sh), allow the camera and microphone, and it raises an alert with a picture when something moves or makes a sound. It runs in the browser as an installable web app, needs no account, and in the browser-only setup no frame leaves the device. Free and MIT-licensed: [github.com/framerslab/safeos](https://github.com/framerslab/safeos).

![SafeOS watching a room: a kitten crosses the camera, the Motion meter goes over its line, and the Alerts column lists a motion alert and a sound alert, each with its picture, an Open picture key and an Acknowledge key](/assets/projects/safeos/safeos-watching-alert.png)

## Watching

Monitor compares video frames and sound levels in the browser. Each meter has a line you set; when motion or sound crosses it, the watching device plays an alert sound, shows a notification if the browser allows it, and saves the alert with its picture. Alerts are stored in IndexedDB and reload in History, so nothing is lost when the tab closes.

![The SafeOS monitor in the app: Watch for Motion and sound or Lost and Found, the live camera with its Motion and Sound meters, and the Alerts column with two new alerts](/assets/projects/safeos/safeos-monitor-live.png)

![An alert card close up: Medium severity, Motion at 1:10:42 AM, the saved picture of the kitten, Level 1, Open picture and Acknowledge](/assets/projects/safeos/safeos-alert-card.webp)

## Lost and Found

Add photos of a missing pet and the camera watches for an animal with its colours and shape. A possible match shows the frame with the matched area boxed, a close-up, and the saved photo beside it, so a person can compare the two before acting. It is a lookalike match, not identification: another animal with the same coat can trigger it, and the card says so.

![A Lost and Found match: the camera frame with a green box on the cat, a close-up, Toffee's saved photo, and the question Could this be Toffee?](/assets/projects/safeos/safeos-lost-found-match.webp)

## People and Animals

The People and Animals pages run the [TensorFlow.js](https://www.tensorflow.org/js) COCO-SSD object-detection model on the device and alert when a person or an animal is in view. The model downloads once and can be saved for offline use. After the service worker installs, the app's pages work offline too.

![The SafeOS dashboard: the camera panel, Not watching, a notice when the browser blocks notifications, and the four ways to watch: Motion and sound, Lost and Found, People, Wildlife](/assets/projects/safeos/safeos-dashboard.png)

## Running it yourself

The browser alone is enough. For more, one Docker Compose file pulls the prebuilt images (`ghcr.io/framerslab/safeos-ui` and `safeos-api`) plus an Ollama container with the `moondream` and `llava:7b` vision models, for local scene analysis and notifications from a server on your own network:

```bash
curl -O https://raw.githubusercontent.com/framerslab/safeos/master/docker-compose.ghcr.yml
docker compose -f docker-compose.ghcr.yml up -d
```

Frames reach the server only in a processing mode that uses it. With no cloud AI key configured they stay on your network.

## Limits

SafeOS adds an alert; it does not replace a person nearby. It is not a medical device, does not monitor breathing, and cannot prevent SIDS. A phone or a browser can sleep, lose power or drop the camera, so stay within reach.

## Stack

| Layer | Stack |
|-------|-------|
| **App** | Next.js 15, React 19, TypeScript, Zustand, installable PWA with a service worker |
| **On-device detection** | TensorFlow.js 4, COCO-SSD, frame and sound-level comparison in the browser |
| **Storage** | IndexedDB (`idb`) |
| **Local AI (optional)** | Ollama with `moondream` and `llava:7b` |
| **Deploy** | Docker images on GHCR, Docker Compose |

Built by [Frame](https://frame.dev), the team behind [AgentOS](https://agentos.sh) and [Paracosm](https://paracosm.agentos.sh).
