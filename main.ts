import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Seven-Day Desk-Break Plan — 5 minutes a day, no equipment. Move slowly; stop if anything hurts.

Day 1 — Neck & shoulders, 10:30: chin tucks 10x5 sec; shoulder rolls 10 forward, 10 back; ear-to-shoulder 20 sec each side.

Day 2 — Eyes, 11:00: 20-20-20: every 20 min look 20 ft away 20 sec; slow blinks 10x; eyes closed 30 sec; eye circles 5 each way.

Day 3 — Back, 14:00: seated spinal twist 20 sec each side; chair cat-cow 8 slow rounds; standing back bend 10 sec x3.

Day 4 — Hands & wrists, 10:30: prayer stretch 15 sec; reverse prayer 15 sec; fist open-close 10x; wrist circles 10 each way.

Day 5 — Posture, 15:00: sit tall, squeeze shoulder blades 5 sec x10; standing wall angels 8 slow reps; chest opener 20 sec.

Day 6 — Legs & hips, 11:00: seated marching 30 sec; ankle circles 10 each way; calf raises 10x; hip-flexor stretch 20 sec each side.

Day 7 — Breathing reset, 16:00: box breathing — in 4, hold 4, out 4, hold 4 — x4 rounds; shake out 30 sec; one slow neck roll each way.`;

// Validate the entry gate BEFORE writing anything: 1-1000 chars, not blank.
if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(
    `Entry gate failed: length ${entry.length} must be 1-1000 chars and non-blank`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
