# Telegram bot demo

A clickable demo of the partnerships section of a real Telegram bot, in English and Farsi. Student clubs use that section to advertise in a shared channel.

The demo is a shortened version, and the club, prices and posts are invented. It runs in the browser and never connects to Telegram.

## Try it

Download the project and open `index.html`. There is nothing to install.

## What you can do

- Send a sample ad, pick a free day or urgent, and submit it for review
- Skip ahead to see it published, or cancel it
- Join a campaign and look at open slots, points, appeals and rules
- Switch language at any point without losing your place

## How it works

- `bot.js` holds 20 screens. Each one is a function that returns its text and buttons from the current state.
- Every string sits beside its translation, so the two languages stay in step.
- Farsi switches the chat to right-to-left.
- It uses plain JavaScript, with no libraries.
