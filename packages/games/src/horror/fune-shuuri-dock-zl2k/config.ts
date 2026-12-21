import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「造船所の乾ドック」の演出データ。
 * interact 連鎖、zone 発火、人影 kouin / kouin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "fune-shuuri-dock-zl2k",
  title: "造船所の乾ドック",
  intro: [
    "夜の造船所の乾ドック。",
    "遠くで、鉄の軋む音。",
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
        { type: "subtitle", text: "夜の造船所。乾ドックの船を、見回る。", duration: 5 },
        { type: "objective", text: "船体を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sentai", label: "船体を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "sentai" }, volume: 0.6 },
        { type: "subtitle", text: "船底の手形が、増えている。内側から、外へ。全て、大人の、手の大きさ。", duration: 5 },
        { type: "objective", text: "足場の梯子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ashiba", label: "足場の梯子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ashiba" }, volume: 0.6 },
        { type: "subtitle", text: "工具箱の中に、錆びた名札の山。全て、この船の、元の乗員。", duration: 5 },
        { type: "objective", text: "工具箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kougu", label: "工具箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kougu" }, volume: 0.6 },
        { type: "subtitle", text: "日報に、「船内に、点検員一名、閉じ込め。応答なし」。日付は、明日。", duration: 5 },
        { type: "objective", text: "作業日報を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippou2", label: "作業日報を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "nippou2" }, volume: 0.6 },
        { type: "subtitle", text: "船体の鉄の壁に、耳を、当てる。内側から、あなたの名前を、呼ぶ声。", duration: 5 },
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
        { type: "subtitle", text: "船体の奥から、鉄を、内側から、叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kouin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船体の影に、作業員。船底の手形に、自分の手を、重ねて、確かめるように、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kouin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kouin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kouin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船体の隔壁が、轟音と共に、破れる。内側から、水と共に、無数の、手形が、あなたに、押し寄せる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kouin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kouin2", visible: false },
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
        { type: "lights", group: "fd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鉄を叩く音が、ドック中に、増えて、響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kouin2", visible: true },
        { type: "move", target: "kouin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kouin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kouin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "造船所の乾ドック",
          text: "「ここ、あけて」\n翌日、進水した船の、船底から、叩く音が、止まなかった。点検員の欄には、あなたの名前が、記されていた。",
        },
      ],
    })),
  ],
};
