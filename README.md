# Roots Community Church Media Setup Guide

[Open the live guide](https://rootsmedia.atcwav.chatgpt.site/) on your phone for Sunday setup, wiring photos and troubleshooting.

## Suggest a correction

Open an issue with the screen you used, what you saw and what worked in the gym. For example, if the ATEM cache fills, tell us which ports the Ethernet cable connected to and whether the cache drained after the fix.

This repository is public. Leave out passwords, stream keys, private links and photos of people or account screens. The original setup PDF contains a password. Never upload it here.

## Edit the guide

Open `guide.js` for checklists or `index.html` for wiring and troubleshooting on GitHub and use the pencil button to propose an edit. Search for the sentence you want to change. The following sections hold the instructions.

| Section | Contents |
| --- | --- |
| `guide` in `guide.js` | Volunteer checklists grouped by task, with PDF page references and optional photo paths |
| `routes` | Cable endpoints and photos |
| `issues` | Symptoms shown in the troubleshooting menu |
| `flow` | Questions, answers and next steps |

Checklists use the 72-page media guide, version 4.0, with updates from the team. The lighting on pages 70 and 71 is retired. Please add current fixture photos and confirm storage locations with the lead. “Team check” marks extra operational checks. To attach a photo, use the relative path without the .jpg extension.

Keep the order of entries unless you also update their numeric references. In each flow entry, the third and fourth values point to the Yes and No steps. A pair of null values ends the branch.

## Test a change

Open `index.html` in a browser. No installation or build is needed. Try a phone-sized window, check the relevant photos and follow both answers to each question you changed. Describe what you tested in your pull request.

Please confirm the current 5G wiring and YouTube startup process with the media team before changing those instructions. Flag any step that could interrupt a live service.

## Publishing

The live guide runs on ChatGPT Sites. Merging a pull request does not update it automatically. The site maintainer needs to copy the reviewed files into the Sites project’s `dist` folder, publish and check the live guide. The QR code points to the live guide.
