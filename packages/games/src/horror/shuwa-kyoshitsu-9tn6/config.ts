import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「手話サークルの教室」の演出データ。
 * ホワイトボード board の interact 連鎖（例文①〜③）、窓際の人影 outer / 講師 teacher、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuwa-kyoshitsu-9tn6",
  title: "手話サークルの教室",
  intro: [
    "夜の公民館、手話サークルの教室。",
    "ホワイトボードの文字だけが、白い。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "手話サークルの練習会。ひとり早く着いた。黒板に、例文が書いてある。", duration: 5 },
        { type: "objective", text: "ホワイトボードを読む" },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "board", label: "例文を読み解く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "board" }, volume: 0.5 },
        { type: "subtitle", text: "「ありがとう」。窓の外で、誰かが、同じ形に手を動かした気がした。", duration: 5 },
        { type: "objective", text: "次の例文へ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w2",
      when: { type: "interact", target: "board", label: "次の例文を読む", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "例文②は「いま、何人いますか」。手話で数えると……あなたを入れて、三。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "outer", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外に、人影。ガラスの向こうで、ゆっくり、手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "outer", minAngleDeg: 70 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "outer", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "w3",
      when: { type: "interact", target: "board", label: "最後の例文を読む", maxDistance: 3 },
      requires: ["w2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "board" }, volume: 0.6 },
        { type: "subtitle", text: "例文③は、あなたの名前。続けて「うしろ」を示す手の形。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 138 },
      actions: [
        { type: "visible", target: "teacher", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "講師の席に、誰かが座っている。口は動いている。声は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "t1-gone",
      when: { type: "lookAway", target: "teacher", minAngleDeg: 70 },
      requires: ["t1"],
      actions: [
        { type: "visible", target: "teacher", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "kyoshitsu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "廊下の電気が、落ちた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kyoshitsu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "teacher", visible: true },
        { type: "move", target: "teacher", to: [1, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "teacher", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "手話サークルの教室",
          text: "声のない「ありがとう」が、耳元で、はっきり聞こえた。\n翌週の会員名簿に、あなたの名前が、もう一行ぶん書き足されていた。",
        },
      ],
    })),
  ],
};
