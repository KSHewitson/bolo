# Bolo (বলো)

A phone app for learning Kolkata Bengali with a native speaker. She records the Bengali for each sentence, and you revise it with spaced repetition.

- **Course:** 39 units (beginner A1 to intermediate B1, plus bonus topics) with about 600 English prompts. Each unit has a can-do goal and grammar notes, and every "you" is tagged with which Bengali "you" it needs (tumi / apni / tui).
- **Lessons:** she reads a prompt, corrects the suggested Banglish so it matches what she says, and records it. Prompts can be reworded or skipped, and you can add sentences of your own on any topic.
- **Recap:** *Practise speaking* (see the English, say it, reveal her audio, mark yourself), *Listening drill* (hear it, work out the meaning) and *Test me* (she quizzes you on what the app picks). Sentences you miss come back sooner.
- **Audio:** playback at 0.5× / 0.75× / 1× with the pitch kept natural, plus a repeat loop for shadowing.
- **Grammar:** notes for every unit, plus reference pages (pronunciation guide, pronouns, all tenses, common verbs, negatives).
- **Your data:** everything is stored on the phone and works offline. You can back up to Google Drive or to a zip file.

## Using it

1. Open the site on your Android phone in Chrome, then use **⋮ → Install app** (or the *Install Bolo* card on the Today screen).
2. **Lesson:** Today → *Start lesson*. For each prompt she checks the suggested Banglish (editing it to match how she says it), taps the mic, speaks and taps stop. It plays back straight away. Re-record if needed, then *Save & next*.
3. **Between lessons:** Today → *Practise speaking* or *Listening drill*, about 5 to 10 minutes a day.
4. **Next lesson:** start with *Test me*. She reads the English out and marks your answer. She can add pronunciation notes as she goes.

Grammar → *How this course works* has more tips.

## Deploying (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` tests, builds and publishes on every push to `main`. One-off setup:

```bash
gh repo create bolo --public --source . --push
gh api -X POST repos/{owner}/bolo/pages -f build_type=workflow
```

The site will be at `https://<your-username>.github.io/bolo/`.

## Google Drive backup (optional, free, about 10 minutes)

The app talks to Drive directly from the phone, so there's no server. It needs a Google OAuth client ID:

1. Go to <https://console.cloud.google.com/> and create a project (e.g. "Bolo").
2. **APIs & Services → Library**: search for **Google Drive API** and click **Enable**.
3. **Google Auth Platform → Get started**: app name *Bolo*, your email, audience **External**, then create.
4. **Audience → Test users**: add your own Google account. The app can stay in "Testing" for good, since only you use it.
5. **Data access → Add or remove scopes**: add `https://www.googleapis.com/auth/drive.file`. This scope only lets Bolo see files it created itself.
6. **Clients → Create client → Web application**:
   - Authorised JavaScript origins: `https://<your-username>.github.io`
   - Authorised redirect URIs: `https://<your-username>.github.io/bolo/` (the trailing slash matters)
7. Copy the **Client ID** and build it into the app:

   ```bash
   gh variable set GOOGLE_CLIENT_ID --body "1234…apps.googleusercontent.com"
   gh workflow run deploy.yml
   ```

   Or paste it on the phone under Settings → Advanced.

Settings → *Back up now* then signs you in with Google and uploads into a **Bolo backup** folder in your Drive. After the first backup, only new recordings are uploaded. *Restore* merges a backup into the phone, and whichever copy of a sentence was changed most recently wins.

No Drive? Settings → *Download backup* saves a `.zip` with all audio and text, and *Import* restores it.

## Development

```bash
npm install
npm run dev        # http://localhost:5173 (use --host to try it on your phone over Wi-Fi)
npm test           # curriculum integrity, spaced repetition, markdown
npm run build      # production build in dist/
```

The microphone needs HTTPS or `localhost`, so to test recording on the phone, use the deployed site.

### Code map

| Path | What it holds |
|---|---|
| `src/data/units-*.ts` | The course: units, grammar notes, prompts |
| `src/data/reference.ts` | Grammar reference pages |
| `src/lib/srs.ts` | Spaced repetition (Leitner boxes) and session picking |
| `src/lib/db.ts` | IndexedDB storage (Dexie) for sentences and audio |
| `src/lib/audio.ts` | Recorder (MediaRecorder) and player |
| `src/lib/backup.ts`, `drive.ts` | Zip backup and Google Drive sync |
| `src/screens/` | Each screen of the app |

### Editing the course

Sentence ids are positional (`hello-1`, `hello-2`, …), and recordings are linked to them, so **only append** new prompts to the end of a unit. Never reorder or delete prompts. Rewording a prompt is fine: each recording keeps the English it was made with. Each prompt is written as `[english, suggested banglish, you?, note?]`; the Banglish only prefills the recording form, and she corrects it before saving.
