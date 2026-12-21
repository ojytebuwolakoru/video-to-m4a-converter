# Video to M4A Converter

Video to M4A Converter creates a separate AAC audio file from a saved video in Chrome. With Audio Extractor, choose your recording, select M4A, and download the soundtrack. Keep a full presentation or use a time range to save just the passage you want to listen to, share, or add to another project.

Download: https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github

[![Alt text](https://developer.chrome.com/static/docs/webstore/branding/image/HRs9MPufa1J1h5glNhut.png)](https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github)

## AAC audio inside an M4A file

M4A is the output file container. The extension encodes its audio using AAC and offers 128, 192, 256, and 320 kbps choices. A smaller bitrate reduces the approximate file size for a recording of a given duration. A larger one leaves the encoder more data to represent the source sound.

You can start with common video formats such as MP4, MOV, WebM, MKV, AVI, and MPEG, depending on the audio codec stored inside them. M4A output can be useful for a voice memo workflow or a listening copy used in software that accepts AAC audio.

## Convert a video to M4A

1. Install Audio Extractor and open its workspace with the toolbar icon.
2. Click **Choose a video** or drop a local video into the workspace.
3. Select **M4A** under **Audio format** and choose your bitrate.
4. To export an excerpt, enable **Extract a time range** and enter the start and end in seconds.
5. Select **Extract audio** and wait for the M4A download.

For a short meeting excerpt, preview the relevant sentence and include enough context at the start and end. Preview playback is available when Chrome supports the source video's codecs.

## A practical size guide

At a fixed bitrate, duration is the main influence on compressed audio size. A ten-minute AAC export at 128 kbps occupies roughly 9.6 MB before container overhead. The same duration at 256 kbps is roughly 19.2 MB. Use those figures to choose settings before exporting a long recording.

The maximum output is 256 MiB. You can shorten the selected range when the estimated export would exceed that size. The complete source video must be within the 128 MiB input limit even for a brief excerpt.

## Local conversion and the exported track

Files are processed on your computer, and the converter works offline after installation. Each extraction handles one video and produces stereo audio from the marked default track, or the first track if no default is marked.

The AAC encoder creates a new audio representation at your chosen bitrate. Recordings with existing noise, distortion, or compressed sound retain those source characteristics. A different output format provides a reusable file for your workflow.

**[Open Audio Extractor in the Chrome Web Store](https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github)**