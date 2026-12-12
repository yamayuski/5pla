import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サイレントのスマホ」の演出データ。
 * interact 連鎖、zone 発火、人影 anata / anata2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seitai-sumaho-kyuin-x9da",
  title: "サイレントのスマホ",
  intro: [
    "夜のワンルーム。",
    "遠くで、バイブ音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜のワンルーム。スマホの震えが、気になる。", duration: 5 },
        { type: "objective", text: "机のスマホを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sumaho", label: "机のスマホを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sumaho" }, volume: 0.6 },
        { type: "subtitle", text: "画面に、番号のない着信。出ると、自分の呼吸だけが、聞こえる。", duration: 5 },
        { type: "objective", text: "クローゼットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "closet2", label: "クローゼットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "closet2" }, volume: 0.6 },
        { type: "subtitle", text: "クローゼットの中で、別のスマホが、鳴る。着信音は、自分の設定と、同じ。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed2", label: "ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "bed2" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドの下から、通話中の、ささやき。今夜の、あなたの行動を、先に、話している。", duration: 5 },
        { type: "objective", text: "洗面所の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "senmen", label: "洗面所の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "senmen" }, volume: 0.6 },
        { type: "subtitle", text: "洗面所から、電話の声。「今、後ろにいる」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スマホが、ぶるる、と、震えた。画面は、真っ暗なのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "anata", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗面所の前に、あなたと同じ服の、後ろ姿。スマホを耳に当て、こちらの声を、しゃべっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "anata", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "anata", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "anata2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのスマホが、一斉に、鳴り響く。振り向いた同じ顔が、耳元まで、一瞬で、詰める。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "anata2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "anata2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "su", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、ひとりでに、かかる。電話の声が、部屋の中から、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "su", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "anata2", visible: true },
        { type: "move", target: "anata2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "anata2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "anata2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "anata2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サイレントのスマホ",
          text: "「もしもし、わたし」\n翌朝、通話履歴に、あなた自身の番号。通話時間、五時間。",
        },
      ],
    })),
  ],
};
