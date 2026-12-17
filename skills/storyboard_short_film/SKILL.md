# Storyboard Short Film

## Read the spec before generating

- Read the storyboard and every source the user points to, such as worldbuilding or character pages, before generating any image or video. A prompt in chat does not replace the fuller spec the user named.

- Extract the hard constraints into a short production sheet before prompting. Cover each segment timing and total duration, point of view, camera behavior, sound, dialogue, and what must not be shown or explained.

- Check that the segment timings sum to the stated total. Never replace uneven storyboard timings with equal-length segments.

- Separate settled setting from undecided options in the source. Carry settled rules into every prompt, mark undecided items as undecided, and never present a choice you made for an undecided item as the user's decision.

- Name the world rules that a generator is likely to break, including era, region, religion, architecture, clothing, technology and which cultures or visual languages must stay out of this setting. Repeat the relevant exclusions in each segment prompt instead of assuming one mention carries over.

- Treat a deviation from a settled world rule as a setting error, not a minor art difference. Say plainly what crossed the line and fix the affected segments.

## Lock references before the batch

- Build one master reference set before generating segments. Cover the main location in a wide view, each recurring character in costume, and each recurring prop, statue or structure at its true scale.

- Show the user the character and location keyframes for approval when identity, costume or a key structure is new or was just corrected. Generate the full batch only after that approval, so one wrong costume does not get repeated across every segment.

- Scope a reference photo to exactly what the user says to carry over, such as face and hairstyle only. State in the prompt what to replace, including clothing, setting and era, so the photo does not pull modern or unrelated details into the film.

- Derive clothing from the character role in the storyboard, not from a vague era label. A cleric, soldier, farmer or noble in the same century wears different clothes, and the prompt should name the role-specific garments and insignia.

- Write a continuity bible from the approved references. Fix the place layout, time of day, light direction, weather, cast, wardrobe, prop scale and color palette, and reuse the same wording in every segment prompt.

- Plant a location or structure in an early wide shot when a later segment reveals or approaches it. A key place that first appears near the end reads as a cut to somewhere new.

## Generate segments

- State how many clips the batch will generate before starting, including any redo. Generate at most 6 video clips per user message.

- Give each segment prompt the same continuity wording plus only that segment action, camera move and sound. Keep the point of view absolute when the storyboard requires it and say whose eyes the camera is and who stays the observed subject.

- Design the joins while prompting, not only in the edit. Use sound leading the picture, a matched object or movement, a gaze that motivates the next shot, or one continuous camera move across what would otherwise be a hard cut.

- Track each segment as done, failed or needing a redo. Reuse finished segments and regenerate only the ones that failed or broke a constraint, so a single fix never restarts the whole film.

- Retry a failed segment from the approved keyframe with a simpler prompt that keeps the hard constraints. Do not ask the user to restate a storyboard they already gave, and report which segments are still missing if a retry does not work.

## Edit and verify

- Edit to the storyboard timings, using trims before speed changes. Flag any segment you had to slow down or speed up noticeably, since that changes performance and sound.

- Verify the finished file with `ffprobe` for duration, resolution, frame rate and audio. Keep the generated audio unless the user asked for silence or a replacement track.

- Extract frames from every segment and at every cut point with `ffmpeg`, then inspect them against the production sheet. Check place, light, cast, wardrobe, prop scale, forbidden elements and whether the joins read as one continuous space.

- Report deviations you find at their real size before the user has to spot them. Name the segment, what differs from the spec, and whether you will redo that segment or need the user's call on an undecided item.

- Deliver the film with its verified duration and segment timings. Say which checks you ran on extracted frames and do not claim you watched playback.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Approve one segment end to end before the batch when the style, point of view or a reveal is untested. One good segment is cheaper than six consistent mistakes.

- Ask the user to settle only the undecided items that change generation, and offer your recommended default for each. Settled items need no reconfirmation.

- Keep the production sheet and approved keyframes with the project files so a later redo starts from the same references instead of new guesses.
