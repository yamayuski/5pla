import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「母校の同窓会準備室」の演出データ。
 * 名簿 doukyuu → nafuda → kokuban2 → album6 の interact 連鎖、zone 発火のチャイム、人影 doukyusei / doukyusei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "denwa-bokou-renraku-hhba",
  title: "母校の同窓会準備室",
  intro: [
    "三十年ぶりの母校の教室。",
    "遠くで、校庭の、風の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.055, 0.05, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "卒業三十年の同窓会の準備。母校の教室で、名札を並べる。", duration: 5 },
        { type: "objective", text: "同窓会名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "doukyuu", label: "同窓会名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "doukyuu" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の欠席の丸が、一人ずつ増える。欠席者は、全員、卒業していない。理由の欄は、全て「亡」。", duration: 5 },
        { type: "objective", text: "名札の机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nafuda", label: "名札の机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nafuda" }, volume: 0.6 },
        { type: "subtitle", text: "名札の中に、一枚、見覚えのない名前。卒業写真に、いなかった、顔の名札。", duration: 5 },
        { type: "objective", text: "黒板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kokuban2", label: "黒板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kokuban2" }, volume: 0.6 },
        { type: "subtitle", text: "黒板に、白いチョークで、「出席をとります」。名前が、一人ずつ、読み上げられていく。", duration: 5 },
        { type: "objective", text: "卒業アルバムを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "album6", label: "卒業アルバムを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "album6" }, volume: 0.6 },
        { type: "subtitle", text: "アルバムの集合写真に、全員が、あなたの方を、見ている。あなただけが、写っていない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室のチャイムが、鳴る。席に着く足音が、一斉に、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "doukyusei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室の最後列に、同級生の影。制服姿のまま、三十年前の、笑顔で、こちらに手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "doukyusei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "doukyusei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "doukyusei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "黒板の前に、卒業できなかった同級生が、整列している。全員が、名札を、あなたに、差し出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "doukyusei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "doukyusei2", visible: false },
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
        { type: "lights", group: "db", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "教室の席の椅子を引く音が、一斉に、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "doukyusei2", visible: true },
        { type: "move", target: "doukyusei2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "doukyusei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doukyusei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doukyusei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "母校の同窓会準備室",
          text: "「出席、一名。全員、揃いました」\n翌朝、同窓会の名簿の最後に、あなたの名前が、追加されていた。出欠の欄は、永遠に、出席だった。",
        },
      ],
    })),
  ],
};
