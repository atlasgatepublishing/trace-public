#!/usr/bin/env python3
"""Chunked faster-whisper transcription, checkpointed per 300s chunk.
Same model and library as /opt/muse/assets/audio/transcribe_chunks.py;
differs only in cpu_threads (4 vs 1) for wall-clock speed on this box.
Output: <outdir>/transcript.txt with [start - end] lines, chunk JSONs,
and complete.json when finished. Resumable: existing chunk JSONs are reused.
"""
import argparse, json, os, subprocess, sys, time

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", required=True)
    ap.add_argument("--output-dir", required=True)
    ap.add_argument("--model", required=True)
    ap.add_argument("--language", default="en")
    ap.add_argument("--chunk-seconds", type=int, default=300)
    args = ap.parse_args()

    os.makedirs(args.output_dir, exist_ok=True)
    dur = float(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "csv=p=0", args.input]).decode().strip())
    n_chunks = int(dur // args.chunk_seconds) + (1 if dur % args.chunk_seconds else 0)

    from faster_whisper import WhisperModel
    model = WhisperModel(args.model, device="cpu", compute_type="int8",
                         cpu_threads=4, num_workers=1)

    all_lines = []
    for i in range(n_chunks):
        start = i * args.chunk_seconds
        cpath = os.path.join(args.output_dir, f"fchunk-{i:04d}.json")
        if os.path.exists(cpath):
            segs = json.load(open(cpath))["segments"]
        else:
            wav = os.path.join(args.output_dir, f"fchunk-{i:04d}.wav")
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(start),
                            "-t", str(args.chunk_seconds), "-i", args.input,
                            "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
            import wave as wavemod
            import numpy as np
            with wavemod.open(wav, "rb") as wf:
                frames = wf.readframes(wf.getnframes())
            audio = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
            segments, _info = model.transcribe(
                audio, language=args.language, beam_size=5, vad_filter=True,
                without_timestamps=False)
            segs = [{"start": s.start + start, "end": s.end + start,
                     "text": s.text.strip()} for s in segments if s.text.strip()]
            json.dump({"chunk": i, "offset": start, "segments": segs},
                      open(cpath, "w"), indent=1)
            os.remove(wav)
            print(json.dumps({"status": "checkpointed", "chunk": i,
                              "seconds": round(min(start + args.chunk_seconds, dur), 1)}),
                  flush=True)
        # merge segments into ~30s lines
        line_start, line_end, parts = None, None, []
        for s in segs:
            if line_start is None:
                line_start, line_end, parts = s["start"], s["end"], [s["text"]]
            elif s["end"] - line_start <= 32:
                line_end, parts = s["end"], parts + [s["text"]]
            else:
                all_lines.append((line_start, line_end, " ".join(parts)))
                line_start, line_end, parts = s["start"], s["end"], [s["text"]]
        if parts:
            all_lines.append((line_start, line_end, " ".join(parts)))

    with open(os.path.join(args.output_dir, "transcript.txt"), "w") as f:
        for a, b, t in all_lines:
            f.write(f"[{a:.3f} - {b:.3f}]  {t}\n")
    json.dump({"status": "completed", "chunks": n_chunks, "seconds": dur},
              open(os.path.join(args.output_dir, "complete.json"), "w"))
    print(json.dumps({"status": "completed", "chunks": n_chunks, "seconds": dur}))

if __name__ == "__main__":
    main()
