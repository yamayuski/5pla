import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牧場の搾乳小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 bk-hito / bk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kogai-bokujou-i7-pvnm",
  title: "牧場の搾乳小屋",
  intro: [
    "夜明け前の牧場。",
    "牛の息、搾乳機の吸引音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜明け前、搾乳小屋で、牛の頭数を数える。", duration: 5 },
        { type: "objective", text: "牛房を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gyuubou", label: "牛房を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "gyuubou" }, volume: 0.6 },
        { type: "subtitle", text: "搾乳機の吸引音が、勝手に、始まる。", duration: 5 },
        { type: "objective", text: "搾乳機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sakunyu", label: "搾乳機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sakunyu" }, volume: 0.6 },
        { type: "subtitle", text: "飼料桶に、見慣れない、人の歯。", duration: 5 },
        { type: "objective", text: "飼料桶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shiryou", label: "飼料桶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "shiryou" }, volume: 0.6 },
        { type: "subtitle", text: "牛の鈴が、人の歩幅で、近づく。", duration: 5 },
        { type: "objective", text: "鈴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suzu", label: "鈴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "牛房の奥で、人が、笑う。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭数は、二十四。もう一度、数える。二十五。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の牛房の闇、四つん這いで、搾乳を待つ人影。牛の鳴き声を、人の喉で、真似ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "牛房の柵が壊れ、四つん這いの人影が、牛よりも速く、床を這って迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bk-hito2", visible: false },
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
        { type: "lights", group: "bk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "牧場への戸が、外から押さえられ、小屋の電灯が、一つずつ、切れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bk-hito2", visible: true },
        { type: "move", target: "bk-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牧場の搾乳小屋",
          text: "「二十六頭目、ごくろうさま」\n翌朝、牧場主は、搾乳小屋の頭数表に、一頭増えた数字と、あなたの長靴を見つける。",
        },
      ],
    })),
  ],
};
