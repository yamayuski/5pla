import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「納骨堂のロッカー」の演出データ。
 * 参拝端末 terminal / 納骨壇 niche-a / 香炉 incense の interact 連鎖、人影 mourner / priest、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nokotsudo-locker-9umx",
  title: "納骨堂のロッカー",
  intro: [
    "夜の納骨堂。",
    "仏具の金色だけが、薄く、光っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.06, 0.06, 0.06], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の納骨堂の管理当番。参拝端末の確認を頼まれた。納骨壇が、整然と、並んでいる。", duration: 5 },
        { type: "objective", text: "参拝端末を操作する" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "terminal", label: "参拝カードをかざす", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "terminal" }, volume: 0.6 },
        { type: "subtitle", text: "ピッ。奥の納骨壇の扉が、一つ、静かに、開いた。名札は、あなたの家の姓。", duration: 5 },
        { type: "objective", text: "開いた扉を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "n1",
      when: { type: "interact", target: "niche-a", label: "開いた扉を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "niche-a" }, volume: 0.6 },
        { type: "subtitle", text: "中は、空。ただ、小さな骨壺を置く台座に、手の跡が、残っている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "mourner", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "参拝席に、喪服の人。手を合わせたまま、微動だにしない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "m1-gone",
      when: { type: "lookAway", target: "mourner", minAngleDeg: 70 },
      requires: ["m1"],
      actions: [
        { type: "visible", target: "mourner", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "i1",
      when: { type: "interact", target: "incense", label: "線香を立てる", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "incense" }, volume: 0.6 },
        { type: "subtitle", text: "立てた線香が、一本、また一本と、ひとりでに、増えていく。煙が、あなたの方へ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "priest", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "祭壇の前に、僧衣の人。経を唱えている。……あなたの名前を、戒名のように。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "priest", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "priest", visible: false },
        { type: "sound", sound: "bell", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全部の納骨壇の扉が、一斉に、開いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "priest", visible: true },
        { type: "move", target: "priest", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "priest", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "priest" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "priest" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "納骨堂のロッカー",
          text: "「お待ちしておりました」\n翌朝、納骨堂の台帳には、あなたの家の納骨壇の使用者欄が、あなたの名前で、更新されていた。",
        },
      ],
    })),
  ],
};
