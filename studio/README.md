# Dr. Token video studio

LiveToken is a silent 15-second Burmese vertical promo with synthetic queue numbers and an illustrative phone UI. The wordmark and colours are placeholders. No API or patient data is used.

## Run locally

Use Node.js 24 and npm. From the repository root on the remotion-video-studio branch run

```sh
cd studio
npm ci
npm run check
npm start
```

Choose LiveToken in Studio. From a second terminal in the studio directory run

```sh
npm run poster
npm run render
```

The first render may download Chrome Headless Shell. To use an installed compatible browser, append `-- --browser-executable=/path/to/chrome` to either npm render command. Outputs are out/poster.png and out/live-token.mp4 (H.264, 1080×1920 at 30 fps). Check [Remotion licensing](https://www.remotion.dev/pricing) before commercial use.

## Produce a new episode

Copy content/ep01.json to content/ep02.json. Supply short lines for the hook (0–4 s), a nonempty list of one- or two-digit demo tokens and a benefit (4–10 s), then action, note and website (10–15 s). Use explicit phrase breaks in the arrays. Check Burmese marks and line fit in preview.

```sh
npx remotion render src/index.tsx LiveToken out/ep02.mp4 --props=content/ep02.json --concurrency=2
```

This repository is public. Keep patient records, personal footage and private credentials out of commits.

## Roadmap

- Foundations and typography [#1](https://github.com/aungkoman/marketing/issues/1) through [#5](https://github.com/aungkoman/marketing/issues/5)
- UI and footage templates [#6](https://github.com/aungkoman/marketing/issues/6) through [#11](https://github.com/aungkoman/marketing/issues/11)
- Episode data, captions and automation [#12](https://github.com/aungkoman/marketing/issues/12) through [#16](https://github.com/aungkoman/marketing/issues/16)

Rendering runs locally. No GitHub Actions or automatic publishing is configured.

## Cinematic shorts

Both projects run at 1080×1920, 30 fps for 16 seconds. Each beat lasts four seconds. The scripts synthesize two original instrumental cues locally before preview or export. No narration is required.

| Episode | Studio ID | Input | Local export |
| --- | --- | --- | --- |
| EP02 | Dawn | content/ep02.json | npm run dawn |
| EP03 | Parallel | content/ep03.json | npm run parallel |

After npm ci, run **npm run cinema** to render both concurrently into out/Dawn.mp4 and out/Parallel.mp4. Each job uses one render worker. On memory-constrained systems run the individual commands separately. Set CHROME_PATH to use an existing compatible browser for these scripts.

- Dawn animates a sunrise over layered ridges. For drone footage, place a 16-second or longer local video in public/private and set footage to private/flight.mp4 in ep02.json. Set focus from 0 to 100 for horizontal framing. Source sound is muted.
- Parallel shows a simulated clinic display and phone on a shared clock. Supply three short integer tokens. No clinic backend is connected.
- For voice-over set narration to a public-relative path such as private/voice.wav in either episode. Cue the recording to the four scenes. Music is lowered under narration.
- Use only synthetic or cleared media. The public directory is served by Studio and copied into local bundles even when ignored by Git. Keep preview servers and bundles private.

## Karaoke shorts · EP04 and EP05

Run `npm run karaoke` for concurrent exports, or `node scripts/render.mjs Waiting` and `node scripts/render.mjs Scan` individually. These commands generate the music first. Preview with `npm start`.

- Waiting (content/ep04.json) uses an animated clock to introduce live token checks.
- Scan (content/ep05.json) illustrates a camera, link and token workflow. The example QR opens the public Dr. Token homepage, not a personal appointment. Use the clinic-issued QR for a real queue.
- Each episode uses eight short phrases, two per scene. Keep each under 900 pixels at 66px in Studio. Karaoke.tsx reveals colour across intact shaped text and eases each line up and back to normal size. Timing follows two-second musical cues, not speech recognition.
- Both shorts are 16 seconds at 30 fps with an instrumental track and synthetic queue data.

## Illustrated shorts · EP06 to EP10

From `studio/`, run `npm run check` and `npm run series`. Each MP4 goes to `out/` under its Studio ID. The queue runs two episodes concurrently, with one rendering worker each. Set `RENDER_JOBS=1` for a sequential export. To choose episodes, pass the IDs to the render script.

```sh
node scripts/render.mjs EP06-PhoneHours EP07-ClinicPlan
node scripts/render.mjs EP09-TeaTime
```

| Studio ID | Input | Story |
| --- | --- | --- |
| EP06-PhoneHours | content/ep06.json | A clock illustrates the time spent on token calls in a hypothetical clinic. |
| EP07-ClinicPlan | content/ep07.json | Calendar pages compare a monthly subscription, its daily average and the annual plan. |
| EP08-Reception | content/ep08.json | A receptionist gets a call while recording arrivals. A demo phone shows how to check the queue. |
| EP09-TeaTime | content/ep09.json | A mother and daughter check the token and share tea. |
| EP10-BeforeYouGo | content/ep10.json | A night street, clinic booklet and demo phone show what to check before leaving. |

Each short lasts 16 seconds at 1080×1920 and 30 fps. Four illustrated scenes each carry two Burmese lines. A colour sweep and eased pop follow two-second intervals on an instrumental soundtrack. The five original music files are in `public/music/`. There is no voice track. Open `npm start` to review a composition, especially the line lengths after editing.

- Keep eight lines in each JSON. The first two episodes substitute the numeric fields in braces. Change the input values once so the graphics and captions stay in sync.
- EP06 uses 60 calls × 2 minutes × 26 open days ÷ 60 = 52 hours on calls. This measures the example workload. Actual time saved will vary.
- EP07 uses 30,000 MMK a month and 300,000 MMK a year. The 1,000 MMK daily figure averages a 30-day month. Twelve monthly charges total 360,000 MMK. Check the [Dr. Token FAQ](https://www.drtoken.live/articles/faq) again before reusing these rates, last checked on 23 December 2026.
- All token numbers, people and screens are illustrative. The QR in EP10 opens the [public homepage](https://www.drtoken.live/). A real queue uses a clinic-issued QR.
