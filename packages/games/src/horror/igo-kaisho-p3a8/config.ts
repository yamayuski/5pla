import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「碁会所の打ち掛け」の演出データ。
 * 碁盤 goban → goke → kansen → kakejiku の interact 連鎖、zone 発火の打音、人影 taikyokusha / oyakata、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "igo-kaisho-p3a8",
  title: "碁会所の打ち掛け",
  intro: [
    "閉店後の碁会所。",
    "碁石を打つ、乾いた音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.015 },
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
        { type: "subtitle", text: "閉店後の碁会所。打ちかけの盤を、片付ける。", duration: 5 },
        { type: "objective", text: "碁盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "goban", label: "碁盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "goban" }, volume: 0.6 },
        { type: "subtitle", text: "盤上の布石が、今朝あなたが、家を出た順番に、並んでいる。", duration: 5 },
        { type: "objective", text: "碁笥を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "goke", label: "碁笥を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "goke" }, volume: 0.6 },
        { type: "subtitle", text: "碁笥の石が、全て、白。黒は、盤の上にだけ。数えると、あなたの歳。", duration: 5 },
        { type: "objective", text: "観戦席を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kansen", label: "観戦席を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kansen" }, volume: 0.6 },
        { type: "subtitle", text: "観戦席に、観戦者の座布団が、満席。全員、あなたの方に、体を向けている。", duration: 5 },
        { type: "objective", text: "掛け軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛け軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の字。「負けました」。落款は、あなたの名前で、墨が乾いていない。", duration: 5 },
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
        { type: "subtitle", text: "碁石を打つ音が、四方から、鳴り続ける。灯りが、一手ごとに、一つずつ、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taikyokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "碁盤の向かいに、対局者の人影。碁笥に手を入れたまま、あなたが、置くのを、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taikyokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taikyokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oyakata", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "掛け軸の中から、羽織の老人。扇子を鳴らし、一手ずつ、歩幅を、詰めてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oyakata", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oyakata", visible: false },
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
        { type: "lights", group: "ig", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "盤の方から、「次は、あなたの手番です」と、声がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ig", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oyakata", visible: true },
        { type: "move", target: "oyakata", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oyakata", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyakata" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyakata" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "碁会所の打ち掛け",
          text: "「投了」\n翌朝、碁会所の盤に、封じ手の袋が、置かれていた。中の紙には、あなたの名前と、「投了」。対局は、終わっていた。",
        },
      ],
    })),
  ],
};
