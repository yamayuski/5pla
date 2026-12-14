import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の布団上げ」の演出データ。
 * interact 連鎖、zone 発火、人影 ryokan-hito / ryokan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-rouka-futon-agari-x6u8",
  title: "旅館の布団上げ",
  intro: [
    "古旅館の客室。",
    "布団の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "朝食前の旅館。布団を、上げる。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団をめくる。人の形の窪みが、まだ、温かい。枕に、長い髪。", duration: 5 },
        { type: "objective", text: "枕を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "makura", label: "枕を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "makura" }, volume: 0.6 },
        { type: "subtitle", text: "枕の下に、宿泊者の、名札。あなたの、名前。日付は、一昨日。", duration: 5 },
        { type: "objective", text: "行灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "andon", label: "行灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "andon" }, volume: 0.6 },
        { type: "subtitle", text: "行灯が、ひとつ、ともる。紙に映る、座った、人影。", duration: 5 },
        { type: "objective", text: "宿泊札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fuda", label: "宿泊札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "宿泊札が、全部、裏返っている。裏には、同じ、一文字。「死」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣の部屋から、布団を、めくる音。あなたは、まだ、この部屋の、一組目。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryokan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の端の部屋、障子の隙間に、女将の人影。布団を、抱えたまま、立ち尽くしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryokan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryokan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryokan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部の障子が、一斉に、開く。布団の山が崩れ、中から、白い腕が、びっしり、突き出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryokan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryokan-hito2", visible: false },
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
        { type: "lights", group: "rf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の障子が、すべて、閉まる。端から端まで、人の形の、布団の山。ゆっくり、盛り上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryokan-hito2", visible: true },
        { type: "move", target: "ryokan-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryokan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の布団上げ",
          text: "「おはよう、ございます」\n翌朝、旅館の布団部屋に、一組、余計な布団が、あった。めくると、あなたの寝息が、まだ、聞こえた。",
        },
      ],
    })),
  ],
};
