import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「湿原の木道」の演出データ。
 * ゾーン z1/z2、ベンチ rest の interact、人影 walker / stand、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shitsugen-mokudo-bs63",
  title: "湿原の木道",
  intro: [
    "霧の湿原の木道。",
    "足元の板が、湿って、鈍く光る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.06, 0.07, 0.07], density: 0.03 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "footsteps", at: "player", volume: 0.3 },
        { type: "subtitle", text: "霧の湿原の木道。日没後の見学は、禁止。最後の見学者として、入口へ戻る。", duration: 5 },
        { type: "objective", text: "木道を進む" },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8], radius: 1.8 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "板を踏む足音が、一歩、先に聞こえた。自分の足は、まだ、上がっていない。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "前方の霧に、人影。背を向けて、あなたと同じ速さで、遠ざかる。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "rest", label: "休憩所のベンチを見る", maxDistance: 3 },
      requires: ["z1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rest" }, volume: 0.6 },
        { type: "subtitle", text: "濡れたベンチ。座った跡が、まだ、温かい。霧の向こうから、息づかい。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "z2",
      when: { type: "zone", center: [0, 0, 16], radius: 1.8 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "lights", group: "moor", on: false },
        { type: "subtitle", text: "足音が、あなたの背後と、前方から、同時に、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "stand", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "木道脇の水面に、立つ人。膝まで、水に浸かって、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "stand", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "stand", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "moor", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 118 },
        { type: "subtitle", text: "霧が、一気に、濃くなった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "moor", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "walker", visible: true },
        { type: "move", target: "walker", to: [0, 0, 10], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "walker", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "walker" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "walker" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "湿原の木道",
          text: "「ようやく、追いついた」\n翌朝、湿原の見学者名簿には、入った人数より、出た人数が、一人ぶん、少なく記録されていた。",
        },
      ],
    })),
  ],
};
