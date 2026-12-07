---
name: read-link
description: >
  Read a shared link first-hand: its text, and every image, video and audio track it carries,
  seen as pixels and heard as a transcript. Use whenever the user shares a URL you must
  understand or act on: a post, video, article or doc.
---

# Read a link

A link's media is the content. A caption names the idea; the video shows the behaviour you are
asked to build. Read every item **first-hand**: a claim about an image or a video comes from
looking at its pixels, and a claim about speech comes from its transcript. The caption, alt text,
replies and your own guess stay what they are: someone's description.

Work in a fresh scratch folder, one per link.

## Be a polite client

Aggressive sites (X, Instagram, LinkedIn, Reddit, YouTube) rate-limit and ban clients that
behave like scrapers. Stay **polite**:

- Touch only the shared link and the media it holds. Replies, profiles, related videos and
  further pages stay unfetched unless the user asks for them.
- Fetch each file once, into the scratch folder. Frames, sheets and transcripts all come from
  that local copy.
- Ask for exactly what you need: one video format, one subtitle language. A wildcard such as
  `--sub-langs 'en.*'` pulls every translated track, and YouTube answers it with a 429.
- Download anonymously. A downloader given the user's cookies or credentials
  (`--cookies-from-browser`, `--username`) ties the scraping to their account, and the site bans
  the account. Content behind a sign-in is read in the browser, at human pace, or handed off.
- A 429, 403, CAPTCHA or bot check is an answer. Pause, retry once at most, then move down a
  rung or mark the item **blocked**. Keep your own identity: a block is reported, never routed
  around with a spoofed user agent, a proxy or a retry loop.

## 1. Inventory, cheapest first

Take the first rung that returns the page's text and its media URLs. Each rung down costs more
requests and looks more like a bot:

1. **A structured endpoint**: one request, JSON with direct media URLs.
   - X: `curl -s https://api.fxtwitter.com/<user>/status/<id>`; media sits under
     `.tweet.media.all`.
   - Reddit: the post URL with `.json` appended.
   - A video site: `uvx yt-dlp --dump-json <url>` reads metadata and downloads nothing.
2. **A plain fetch** of the page, with your web-fetch tool or `curl`, for articles and docs.
3. **The browser**, last: it loads hundreds of requests and runs as the user's signed-in
   session. One tab, one page.

List every media item: images, videos, GIFs, audio, embeds, attached PDFs. A video player that
shows `00:00`, a poster image or a blank box is a video item.

Done when every item on the page has a line in the list.

## 2. Download

Download each media URL the inventory found, once:

```sh
curl -sL -o <name> '<direct media url>'
```

When the inventory gave no direct URL, let yt-dlp find it, capped at 720p:

```sh
uvx yt-dlp -f 'b[height<=720]/b' --sleep-requests 1 -o 'media-%(autonumber)s.%(ext)s' <url>
```

When a download is blocked, use the browser on the page itself: play each video muted, seek
it with `video.currentTime`, and screenshot it at the moments step 3 names. Close any sign-in
overlay first: it blocks the element screenshot.

Done when every item is a local file, open in the browser, or marked **blocked**.

## 3. Turn each item into something you can see or read

**Video: a frame sheet.** One image holds nine time-stamped frames, at up to one frame per second
and at most four sheets:

```sh
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 media-00001.mp4)
fps=$(awk -v d="$dur" 'BEGIN{r=36/d; print (r>1?1:r)}')
ffmpeg -v error -i media-00001.mp4 -vf "fps=$fps,scale=640:-2,drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=24:fontcolor=yellow:box=1:boxcolor=black,tile=3x3" sheet-%02d.jpg
```

For a long video, the sheets are sparse. Cut a denser sheet around each moment the transcript
points to: add `-ss <start> -t <length>` before `-i`.

**Speech: a transcript.** Check the audio first:
`ffprobe -v error -show_entries stream=codec_type -of csv=p=0 <file>` lists `audio` when there is
any. Take the site's subtitles when the metadata lists them:

```sh
uvx yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs en <url>
```

Otherwise transcribe the local file, with no request at all:

```sh
uvx whisper-ctranslate2 <file> --model base --output_format srt --output_dir .
```

Use `--model small` when the speech is technical or accented.

## 4. Look

View every image, frame sheet and screenshot as pixels. Use a file reader that renders images
when you have one. Otherwise serve the folder and open each file in the browser, which blocks
`file://` URLs:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Stop the server when you are done.

Read each frame sheet in time order. Note what changes between frames: what is clicked, what
appears, what moves, any highlight or annotation, any on-screen text. That change is usually the
point of the video.

Done when every item in the inventory is **seen**, **heard**, or **blocked** with the reason.

## 5. Report

Lead with what the media shows, per item, with timestamps for video. Mark each point the caption
states but the media does not show, and each detail the media shows but the caption leaves out.
Name every blocked item and what it holds back.

Build or answer from this report, never from the caption alone.
