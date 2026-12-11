import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の布団部屋」の演出データ。
 * 布団の山 futonyama → kyakushitsu → sheets → bell5 の interact 連鎖、zone 発火の足袋の音、人影 nakai / nakai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-oyu-kekkai-ooad",
  title: "旅館の布団部屋",
  intro: [
    "老舗旅館の布団部屋。",
    "遠くで、廊下の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "老舗旅館の布団部屋。シーツの数を、数える。", duration: 5 },
        { type: "objective", text: "布団の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futonyama", label: "布団の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "futonyama" }, volume: 0.6 },
        { type: "subtitle", text: "布団の山の一番上が、温かい。人の形の窪みが、あなたの、背丈と、同じ。", duration: 5 },
        { type: "objective", text: "客室札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyakushitsu", label: "客室札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyakushitsu" }, volume: 0.6 },
        { type: "subtitle", text: "客室札の「満室」。全て、使用中。使用者の名前の欄が、全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "シーツを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sheets", label: "シーツを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sheets" }, volume: 0.6 },
        { type: "subtitle", text: "シーツのかごの全てに、寝汗の跡。ひとつに、長い黒髪が、何本も、絡んでいる。", duration: 5 },
        { type: "objective", text: "ベルを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bell5", label: "ベルを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "bell5" }, volume: 0.6 },
        { type: "subtitle", text: "フロントのベルが、鳴る。誰も、押していない。鳴るたび、布団の山が、一つ、増える。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "旅館の廊下から、仲居の足袋の、すり足の音。全ての襖が、一斉に、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nakai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅の暗がりに、割烹着の仲居。畳んだ布団を、ずっと、整えている。手が、あなたの方へ、少しずつ、伸びる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nakai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nakai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nakai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "布団の山が、崩れ、中から、長い黒髪の仲居が、這い出る。「お客様、お休みの時間です」。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nakai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nakai2", visible: false },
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
        { type: "lights", group: "ro", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "布団の山の裏から、衣擦れの音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ro", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nakai2", visible: true },
        { type: "move", target: "nakai2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nakai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の布団部屋",
          text: "「お客様、お休みの時間です」\n翌朝、布団部屋の布団の山が、一組、増えていた。一番上の布団には、あなたの寝汗の、跡があった。",
        },
      ],
    })),
  ],
};
