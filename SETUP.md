# Team War: setup guide for testers

Thanks for testing! This guide takes about **10 minutes** the first time. Follow the steps in order and don't skip the checks (✅). They tell you each part works before you go live.

**What Team War does:** viewers' gifts push a tug-of-war bar. Red team = **Punishers**, Blue team = **Helpers** (you can rename both). Each side shows its top gifters, so you can see who your "opps" are.

---

## What you need

- [ ] A **Windows PC** (this is the setup we tested)
- [ ] **TikTok LIVE Studio** *or* **OBS Studio**
- [ ] **TikFinity Desktop**, the desktop app, not only the website. Download it from the official site: https://tikfinity.zerody.one
- [ ] **Google Chrome** (only for setup and checks)
- [ ] About 10 minutes, *before* your stream

You do **not** need to install anything from us. Team War is a web page.

---

## Part 1: Get TikFinity ready (2 min)

1. Install and open **TikFinity Desktop**.
2. Log in and connect it to your TikTok account, following TikFinity's own steps.
3. Keep TikFinity **open** the whole time you stream. Team War reads your gifts from it.

> ⚠️ **Important:** open TikFinity **before** your streaming app and before the overlay. If the bar later says "not connected", close TikFinity completely and open it again (see *Troubleshooting*).

---

## Part 2: Make your overlay (3 min)

1. In Chrome, open **https://manacorelabs.github.io/teamwar/**
   The left side has settings, and the right side has a live preview.
2. **Red team**: pick a name (default `PUNISHERS`) and a color.
3. **Red team → "Gifts that count for red"**: one gift name per line, spelled **exactly** like TikTok shows it (for example `Rose`).
4. **Blue team**: same thing, with its own gift list (default `HELPERS`).
5. **Gifts not on either list → Count for**: choose `nobody` (ignore them), `red` or `blue`.
6. **Look**: pick a font, text color, size, and **Position** (`top` or `bottom` of the screen).
7. **Rounds** (optional):
   - **Round length (s) = 0** means one endless battle with no timer. **Start with this.**
   - Want timed rounds? Type a length like `180` (3 minutes). When a round ends, the overlay waits on "READY" until you start the next one. Tick **Auto-start next round** to make rounds run back to back.
8. **Leaderboards**: on or off, and how many names per team.
9. **Connections → Your TikTok @name**: type your username (for example `@yourname`). This lets you control the battle from your own chat (Part 6).
   - Leave **TikFinity address** as it is.
   - Leave **Gift relay** **empty**.
   - Your private **remote control link** is made automatically (more in Part 6).
10. Use the **test buttons** under the preview (*Test: Rose → red*, etc.) to see it move.

✅ **Check:** the preview shows your names and colors, and the test buttons move the bar.

> 💾 Your settings are saved **inside the link** you copy next. Keep that link somewhere safe (notes app, Discord DM to yourself). To change settings later, paste your link into Chrome, then replace `overlay.html` with `settings.html` in the address.

---

## Part 3: Put the TEST version on your stream first (2 min)

The test link runs the same overlay with **fake gifts every 1–2 seconds**, so you can place and size it without real gifts. Fake scores never mix with your real battle.

1. On the settings page, click **Copy test link (fake gifts)**.
2. Add it to your streaming app.

**TikTok LIVE Studio**
1. Under **Sources**, click **Add** (**+**) and choose **Link**.
2. Paste the test link, then confirm.
3. Drag the box where you want it, and drag its corners to resize. **The overlay always fits inside the box**, so a wider box makes a bigger overlay.

**OBS Studio**
1. In **Sources**, click **+** and choose **Browser**.
2. Name it `Team War`, click **OK**.
3. Paste the link into **URL**.
4. Set **Width** and **Height** to your canvas size: `1080` × `1920` for portrait, or `1920` × `1080` for landscape.
5. Click **OK**, then move or resize it in the preview.

✅ **Check:** the bar moves by itself, little `+points @name` pops appear, and the names fill the leaderboards.

---

## Part 4: Swap in the REAL link (1 min)

1. Back on the settings page, click **Copy overlay link** (the big button).
2. In your streaming app, open the Team War source and **replace** the test link with this one.
   - LIVE Studio: right-click the source → edit/properties → paste.
   - OBS: double-click the source → paste in **URL** → OK.
3. The bar should now sit still at 0 vs 0, waiting for real gifts.

✅ **Check (recommended):** do one quick private test stream and have a friend send a cheap gift that's on one of your lists. The bar should move toward that team.

---

## Part 5: During your stream

- Gifts on the **red list** push red, gifts on the **blue list** push blue.
- **Points = coin value × how many sent.** A Rose (1 coin) = 1 point, and a 10-Rose streak = 10 points.
- Streaks count **once the streak finishes**, so there can be a short delay. That's normal.
- **Every stream starts a new battle automatically** (0 vs 0) when you go live. Untick **New battle when I go live** in settings if you'd rather keep scores across streams.
- Scores **survive** if your streaming app refreshes or restarts mid-stream.

---

## Part 6: Remote control: reset and rounds from your phone

The settings page makes a private **remote control link** for you.

1. On the settings page, click **Copy remote control link** (or **Open remote**).
2. Open it on your **phone** (text or DM it to yourself) or in any browser. Tip: "Add to Home Screen" makes it one tap.
3. While you're live, tap:

| Button | What happens |
|---|---|
| **RESET BATTLE** | New battle. Scores go to 0 vs 0. (It asks you to confirm.) |
| **START ROUND** | Starts a timed round (only if you set a round length). |
| **END ROUND** | Ends the round now and shows the winner banner. |

You'll see **✓ Battle reset** on the remote, and the overlay changes within a second or two.

> ⚠️ **The remote only works with an overlay link copied *after* the remote key was made.** If you set up Team War before the remote existed, click **Copy overlay link** again and update the source in your streaming app (one time only).
> 🔒 **Keep both links private.** Anyone with them can reset your battle. If a link leaks, click **New remote key**, then copy the overlay link again and update your streaming app.

### Chat commands (beta, backup option)

If you entered your **@name** (Part 2, step 9), you and your mods can also type `!teamreset`, `!roundstart` and `!roundend` in your LIVE chat. **Heads-up:** in our testing, TikTok didn't pass chat messages along to TikFinity, so these may do nothing. Use the remote instead. If they work for you, tell us (Part 8)!

---

## Part 7: Troubleshooting

**The bar doesn't move on real gifts**
1. Is **TikFinity Desktop** open and connected to your LIVE? It has to be the desktop app.
2. Is that gift on one of your lists, spelled exactly like TikTok shows it? Or set **Gifts not on either list** to red or blue.
3. Close TikFinity **completely** (also from the tray by the clock), open it again, then refresh the Team War source.
   - LIVE Studio: right-click → Refresh, or remove and re-add the source.
   - OBS: select the source → **Refresh**.

**Check if Team War can see TikFinity**
1. Copy your real overlay link.
2. In Chrome, paste it and add `?controls=1` right **before** the `#`:
   `https://manacorelabs.github.io/teamwar/overlay.html?controls=1#...`
3. Bottom right says **● TikFinity connected** or **○ not connected**.
4. If Chrome asks to **allow access to devices on your local network**, click **Allow**. That's how the page talks to TikFinity on your own PC; nothing goes out to the internet.

**"Enter correct URL" in LIVE Studio**
Make sure you pasted the **whole** link: it starts with `https://` and contains `overlay.html#`. Paste it into Chrome first to confirm it works.

**The remote says ✓ but the overlay didn't change**
Your overlay link is older than your remote key. Copy the overlay link again from settings and update the source in your streaming app.

**It's cut off or tiny**
Make the source box wider. The overlay scales to fit the box.

**Scores from a test are still showing**
Tap **RESET BATTLE** on your remote (Part 6). They also clear automatically the next time you go live (with **New battle when I go live** ticked).

---

## Part 8: Report problems or ideas (please do!)

👉 **https://github.com/manacorelabs/teamwar/issues/new/choose**

- Choose **Problem** if something's broken, or **Idea or request** for something you'd like.
- A free GitHub account is needed. No account? Message the person who sent you this, and they'll log it for you.
- Screenshots and short clips help a lot. **Please blur viewer names** before posting, because issues are public.

Helpful details to include: LIVE Studio or OBS, portrait or landscape, what you did, what you expected, what happened.

---

## Privacy

- Your gifts and viewer names stay on **your PC**. Team War reads them from TikFinity locally.
- The page only loads fonts from Google Fonts and viewer profile pictures from TikTok.
- Settings live in your link, and scores live in your streaming app's browser storage. Nothing is sent to us.
- The remote control sends **only** the words `reset`, `startRound` or `endRound` through the free public relay **ntfy.sh**, on your own random private channel. No gifts, names or stream data go through it.
