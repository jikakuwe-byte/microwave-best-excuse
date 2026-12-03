// Entry for make.fun's "The Microwave's Best Excuse": one line of at most
// 280 characters — the excuse the microwave offers when the food comes out
// cold but the plate has been turning the whole time. The judge weighs how
// squarely the line hits the microwave's excuse first, then surprise,
// deadpan nerve, one-line economy and the appliance's own voice. Keep it
// short, sharp and kitchen friendly.
// Candidates (one line each):
//   1. "I spun the plate for two minutes straight. The food chose to stay cold. That is between you and the food." — WINNER.
//   2. "Technically I did my part: the plate rotated beautifully. The heating was the food's responsibility, and it declined." — "it declined" is good deadpan, but "technically I did my part" is the defensive excuse everyone writes.
//   3. "I gave it 800 watts of encouragement. The soup refused to participate. I cannot microwave attitude." — "cannot microwave attitude" is a strong closer, but 800 watts is the detail everyone reaches for.
//   4. "The plate spun, the light glowed, the beep beeped. If the noodles are still cold, that is a noodle problem." — lists the working parts nicely, but "noodle problem" is a weaker punch than blaming the food outright.
//   5. "I am a microwave, not a magician. The plate did three full laps and the chicken is still frozen in the middle." — "not a magician" is the obvious line half the entrants will write.
// The winner wins because it owns the one thing the brief demands — the
// plate DID spin — and then blames the only party left: the food itself.
// "The food chose to stay cold" is absurd and deadpan at once, and "That is
// between you and the food" deflects the complaint to a negotiation the
// owner can never win — the microwave stays polite while refusing all
// responsibility. Short, kitchen friendly, and impossible to reuse in any
// other contest.
// Running the program prints that one line, and nothing else — written out
// directly so no extra blank line or formatting ever sneaks in.

const line =
  "I spun the plate for two minutes straight. The food chose to stay cold. That is between you and the food.";

// Guard: the brief caps the entry at 280 characters — fail loudly instead
// of printing an over-long line if anyone edits the wording later.
if (line.length > 280) {
  throw new Error(`microwave excuse is ${line.length} characters, over the 280-character cap`);
}

process.stdout.write(line + "\n");
