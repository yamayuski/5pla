import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「寄席の楽屋」の演出データ。
 * 太鼓 drum / めくり megri / 座布団 zabuton の interact 連鎖、人影 audience / rakugoka、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yose-gakuya-w5ci",
  title: "寄席の楽屋",
  intro: [
    "閉場した寄席の楽屋口。",
    "客席の暗がりが、息をひそめている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.06, 0.04, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.2 },
        { type: "subtitle", text: "閉場した寄席。楽屋で、出番の太鼓の確認を頼まれた。客席は、真っ暗だ。", duration: 5 },
        { type: "objective", text: "太鼓を確かめる" },
      ],
    },
    {
      id: "d1",
      when: { type: "interact", target: "drum", label: "出番の太鼓を叩く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 0.7 },
        { type: "subtitle", text: "ドン。高座のほうで、座布団を、直す音。そして、拍手。", duration: 5 },
        { type: "objective", text: "出演者の名札を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "megri", label: "名札を見る", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "megri" }, volume: 0.5 },
        { type: "subtitle", text: "トリの名前が、あなたの名前になっている。筆の墨が、まだ、湿っている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "audience", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "客席に、人。顔の見えない暗がりで、揃って、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "audience", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "audience", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "interact", target: "zabuton", label: "座布団を確かめる", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、温かい。高座の上から、ささやく枕。「えー、一席、お付き合いを」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "rakugoka", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "高座に、噺家。小さな身体で、扇子を、持っている。口だけが、あなたに合わせて動く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "rakugoka", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "rakugoka", visible: false },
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
        { type: "lights", group: "yose", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客席の笑い声が、一斉に、止んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yose", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rakugoka", visible: true },
        { type: "move", target: "rakugoka", to: [0, 0.5, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rakugoka", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakugoka" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakugoka" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "寄席の楽屋",
          text: "「お後がよろしいようで」\n翌朝、寄席の演目表の最終行には、あなたの名前で、「落ち」と、書き添えられていた。",
        },
      ],
    })),
  ],
};
