import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「寝台車の検札」の演出データ。
 * 車掌の窓口 conductor / 個室 cabin-a/b の interact 連鎖、人影 passenger / guard、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shindai-kensatsu-eu9g",
  title: "寝台車の検札",
  intro: [
    "夜行の寝台列車の通路。",
    "レールの継ぎ目の音が、一定に、続いている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 13] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.014 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜行の寝台列車。車掌の検札を待って、通路の窓口の前に立つ。", duration: 5 },
        { type: "objective", text: "検札の窓口を見る" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "conductor", label: "検札を受ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "conductor" }, volume: 0.5 },
        { type: "subtitle", text: "切符の席番号が、一つ前の号室に、書き換わった。「七号室へ、どうぞ」。", duration: 5 },
        { type: "objective", text: "個室へ向かう" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cabin-a", label: "三号室を開ける", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "cabin-a" }, volume: 0.6 },
        { type: "subtitle", text: "空室。……敷かれた布団に、人の形の、熱が残っている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "passenger", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の個室の前に、浴衣の人。扉を、内側から、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "passenger", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "passenger", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "cabin-b", label: "二号室を開ける", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cabin-b" }, volume: 0.7 },
        { type: "subtitle", text: "また、空室。窓の外の景色が、同じ駅を、何度も、通り過ぎている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "guard", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "最後尾の連結部に、車掌。検札の鋏を、鳴らしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guard", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guard", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sleeper", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車内の灯りが、落ちた。列車が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sleeper", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guard", visible: true },
        { type: "move", target: "guard", to: [0, 0, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guard", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guard" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "寝台車の検札",
          text: "「お客様、終点です」\n翌朝、寝台列車の乗車記録には、降車しなかった乗客が、一名、静かに、記録されていた。",
        },
      ],
    })),
  ],
};
