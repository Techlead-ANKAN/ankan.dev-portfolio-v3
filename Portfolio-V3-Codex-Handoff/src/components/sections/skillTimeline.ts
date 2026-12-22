import { skills, type Pulse } from "../../content/skills";

const { backend, frontend, name } = skills.flow;

// A server response and the corresponding screen update are separated by the
// return trip. The rejected request never progresses past validation.
const phases = [
  [0, "waiting", -1],
  [1.8, "routing", 0, 2.25],
  [3, "validating", 1],
  [4.1, "rejected", 1],
  [9.6, "routing", 0, 10.05],
  [10.9, "validating", 1, 11.35],
  [12.1, "applying", 2, 12.6],
  [13.4, "writing", 3, 14],
  [14.8, "storing", 4],
  [16.2, "saved", 4],
] satisfies [number, keyof typeof backend, number, number?][];

export function progress(time: number, pulses: Pulse[]) {
  for (const [start, end, direction] of pulses) {
    if (start <= time && time < end) {
      const fraction = (time - start) / (end - start);
      return direction ? 1 - fraction : fraction;
    }
  }
}

export function frameAt(time: number) {
  const index = phases.findLastIndex(([start]) => start <= time);
  const [, phase, stage, moving] = phases[index];
  const travel = moving === undefined ? undefined : progress(time, [[moving, phases[index + 1][0]]]);
  const typed = [7.05, 7.19, 7.33, 7.47, 7.68, 7.79, 7.91, 8.02, 8.13];
  const count = typed.filter(t => t <= time).length;
  const letters = Array.from(name.matchAll(/\S/gu));
  const end = count === typed.length ? name.length : letters[count + 1]?.index;
  const displayName = name.slice(0, end).trimEnd();
  const sending = (time >= 1 && time < 5) || (time >= 8.8 && time < 17.1);
  const invalid = time >= 5 && time < typed[0];
  const saved = time >= 17.1;

  return {
    time, stage, travel, invalid,
    displayName,
    status: backend[phase],
    message: saved ? frontend.saved : sending ? frontend.sending : invalid ? frontend.rejected : frontend.editing,
    action: saved ? frontend.done : sending ? frontend.pending : frontend.save,
    sending,
  };
}
