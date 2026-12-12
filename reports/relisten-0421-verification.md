# Re-listen verification: "Erin Lawrence" or "Liz Lawrence" at the granddaughter passage

Lane BL, Round 9. Run December 9, 2026. Nothing sent anywhere.

## The question

In Notorious Escapades episode 55, Chief Tim Sommer names the granddaughter who found Norma Lipskis. The existing full transcript (podcast-episode-55-transcript.md, turn stamped [04:21]) renders the name "Erin Lawrence." Her obituary (State Journal Register, July 30, 2013) names her surviving granddaughter as "Liz Lawrence" (documented, case fact sheet, Lane A; re-read in Round 3 Lane S, which flagged the conflict and did not merge the names). This verification asks only what word the audio itself carries. It does not ask, and does not answer, whether Erin Lawrence and Liz Lawrence are the same person.

## Method

Source: the verified original audio, podcast-episode-55-norma-lipskis.m4a (3,488.79 seconds), Lane A folder. Slices were cut with FFmpeg and decoded locally with faster-whisper (CTranslate2) in the workspace transcribe venv, following /opt/muse/skills/transcribe-recordings/SKILL.md.

Model limit, stated plainly: the original full pass used whisper-small. The only local models installed are whisper-base and whisper-small, and the bundled pipeline does not download models, so no model larger than whisper-small exists in this pipeline. No transcription connector offers a larger general model for a file upload of this kind. The improvement in this pass is therefore in settings and method, not model size: beam size 10 (the original helper used 5), temperature 0, no initial prompt (the original helper fed prior chunk text forward as a prompt, which can carry a name rendering from chunk to chunk), condition_on_previous_text off, VAD filter on, word level timestamps with per word probabilities. Three independent decodes cover the passage:

* Pass A: whisper-small, the full requested slice, episode time 03:30 to 06:00 (210 to 360 seconds).
* Pass D: whisper-small, a tight window on the name sentence, episode time 04:50 to 05:35 (290 to 335 seconds).
* Pass E: whisper-base, an independent second model, same tight window as Pass D.
* Passes B and C (small and base on 04:00 to 05:00) were also run; both cut off at 05:00, just before the name sentence, and are not relied on for the name.

A timing note: the existing transcript stamps Sommer's whole turn [04:21], its start. The granddaughter sentence itself falls at about 05:03 in the episode (the name word at 303.1 seconds by both small passes), inside that same turn.

## What the better decode transcribes

All three covering passes render the same word. Pass D, the tightest window, transcribed the passage (episode time about 05:01 to 05:06):

"That was down on the bathroom floor. Her granddaughter, Erin Lawrence, found her in the residence that night when she was coming back to check on her."

Pass A, on the full slice, transcribed the same sentence the same way:

"That was termed to be Norma Liskis. That was down on the bathroom floor. Her granddaughter Erin Lawrence found her in the residence that night when she was coming back to check on her."

Word level detail, Pass D: "Erin" at window 13.08 seconds (episode 05:03.1), model probability 0.632; "Lawrence" probability 0.971. Pass A: "Erin" probability 0.638; "Lawrence" probability 0.977.

Pass E, the independent whisper-base model, rendered the identical phonetic word with the masculine spelling: "Her granddaughter, Aaron Lawrence, found her in the residence that night." "Aaron" probability 0.550. Erin and Aaron are homophones in most American speech, so Pass E corroborates the sound while differing on the spelling a transcriber would choose for a woman.

No pass, at any setting, produced "Liz," or any word with an L onset or a Z ending, anywhere in the passage.

## Phonetics, as heard by the decoders

The spoken word occupies about 0.9 seconds across two syllables, stress on the first: an opening vowel, a medial rhotic R, and a reduced second syllable ending in N. In plain phonetics, EH-rin, /ˈɛr.ɪn/. That is "Erin" (or its exact homophone "Aaron"). "Liz" is /lɪz/: one short syllable, beginning with L, ending with Z. The recorded word has no L at its start, has two syllables instead of one, and ends in N instead of Z. The two candidate names are not close sounds, and the audio matches only one of them.

## Verdict on the audio

The name Sommer speaks is "Erin Lawrence." The original transcript's rendering at this passage is confirmed, not corrected, by the re-decode. The conflict with the obituary is therefore in the spoken statement itself, not a transcription error: Sommer said Erin; the family's published obituary says Liz. Whether those are two forms of one granddaughter's name or two different people remains exactly as open as Round 3 Lane S left it, and this file does not merge them.

One honest qualification: the model's probability on the single word "Erin" is moderate, about 0.63, not near certain on its own. What carries the conclusion is the convergence: two whisper-small decodes on different windows and one independent whisper-base decode all land on the same two syllable, R medial, N final word, and none lands anywhere near "Liz." A larger model (whisper-medium or large) is not available in this pipeline; if one becomes available, a fourth pass on the 04:50 to 05:35 window is the exact rerun, and this file's method section is written so it can be repeated as is.

## Other names and name like words in the 03:30 to 06:00 slice that differ from the existing transcript

1. "Officer Caleb Johnson." All three new passes still render "Caleb" (small probability 0.72 to 0.77; base 0.87), the same as the existing transcript. The audio genuinely sounds like Caleb. Village paper proves the officer is Kaleb Dane Johnson. No change: the transcript of the audio says Caleb, the record says Kaleb, and the file keeps both facts separate.
2. "Norma Liskis." Whisper-small renders "Liskis" again (probability about 0.57 to 0.60); whisper-base renders "Liske," "Lyskis," and "Lyski" across its passes. Every model garbles this surname; the correct spelling, Lipskis, is established by the documentary record, not by any decode.
3. The age in the dispatch sentence. The existing transcript reads "a 70 year old female." All three new passes render "seven-year-old female" or "7-year-old female" (the words "seven" and "-year-old" at moderate probability). This is a decode difference inside the slice, flagged here because the task asked for differing names and name like items: on this word the original pass and the new passes disagree, and neither is treated as settled by this file. It does not bear on the granddaughter question.
4. "Six Willimantic Road." Whisper-small renders it recognizably in Pass A ("Six Willimantic Road," "Willimantic" probability 0.34) and garbles it in Pass D ("six-woolimantic"); whisper-base renders "6 Wula Manic Road." The street name is established by the Crime Stoppers notice and the county parcel record, not by any decode.
5. "Rochester." Pass A's opening segment renders "Rod Chester has a reputation of being a very safe community," where the existing transcript carries the sense as Rochester. A segmentation garble, noted for completeness.
6. "Peristerical." Pass A again renders Sommer's word for the granddaughter's state as "peristerical" (probability 0.53), the same garble family as the existing transcript's rendering at [05:11]; the intended word is plainly "hysterical" from context, and no pass resolves it cleanly. Not a name; noted because it sits in the same passage group.

No other personal name appears in the slice. The only personal names spoken in 03:30 to 06:00 are Norma (surname garbled by all models), Officer Johnson (first name rendered Caleb by all models), and the granddaughter, Erin Lawrence.

## Bottom line

Sommer said "Erin Lawrence." The re-listen confirms the existing transcript on the one word it was run to test, with the phonetics stated above and the model limit stated above. The Erin versus Liz question is a records question about identity, not an audio question, and it stays open where Round 3 left it.
