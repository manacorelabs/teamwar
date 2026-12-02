# Team War overlay (beta)

Red team (punishers) vs blue team (helpers) tug-of-war bar for TikTok LIVE. Viewer gifts push the bar, and leaderboards show the top gifters on each side.

**Open it:** https://manacorelabs.github.io/teamwar/

📘 **New here? Follow the step-by-step [SETUP guide](SETUP.md).**

## Setup (about 2 minutes)

1. Install and open **TikFinity Desktop**, connected to your TikTok account. The overlay reads gifts from TikFinity on your own PC.
2. Open the link above. Pick team names, colors, font, and which gifts count for red or blue.
3. Optional: enter your TikTok @name so you can control the battle from your own chat.
4. Click **Copy overlay link**.
5. Paste it into **TikTok LIVE Studio** (Add source → Link) or **OBS** (Browser source). The overlay resizes to fit the box.

## Test it first (no real gifts needed)

Click **Copy test link (fake gifts)** and paste that into your streaming app instead. Fake gifts arrive every 1–2 seconds, so you can check size and placement. Fake scores stay separate from your real battle. Swap in the real link before you go live.

## Remote control

Settings gives you a private **remote control link**. Open it on your phone to **Reset battle**, **Start round** or **End round** while you're live.

## Chat commands (beta)

- `!teamreset`: new battle, scores to zero
- `!roundstart`: start a timed round (only if round length is set)
- `!roundend`: end the round now and show the winner

## Rounds

Rounds are off by default (one endless battle). Set a round length to turn them on. When a round ends, the overlay waits until you start the next one, unless you tick auto-start.

## Not working?

- **Bar doesn't move on gifts:** make sure TikFinity Desktop is open *before* you start, and connected to your LIVE.
- **Check the connection:** open your overlay link in Chrome with `?controls=1` added before the `#` (`.../overlay.html?controls=1#...`). The bottom right says *TikFinity connected* or *not connected*. If Chrome asks to allow access to devices on your local network, click **Allow**: that's how the page reaches TikFinity on your PC.
- **Cut off:** make the source box wider; the overlay scales to fit.

## Problems or ideas

[Report a problem or idea](https://github.com/manacorelabs/teamwar/issues/new/choose). Please blur viewer names in screenshots.

Your data stays on your PC. The page only loads fonts from Google Fonts and viewer avatars from TikTok. The remote control sends only the words reset / startRound / endRound through the free ntfy.sh relay on a random private channel. Settings live in the link, and scores live in your streaming app's browser storage.
