import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「厩舎の夜間見回り」の演出データ。
 * 札 fuda12 → kaiba → teitetsu → kane9 の interact 連鎖、zone 発火の蹴り音、人影 kyuumu / kyuumu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keiba-umaya-yoru-i1us",
  title: "厩舎の夜間見回り",
  intro: [
    "夜の厩舎。",
    "馬の寝息と、鼻を鳴らす音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
  fog: { color: [0.07, 0.06, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "夜の厩舎。馬房を、一つずつ見回る。", duration: 5 },
        { type: "objective", text: "馬房札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuda12", label: "馬房札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda12" }, volume: 0.6 },
        { type: "subtitle", text: "札の馬名が、一つずつ、消えている。最後の札は、人の名前。あなたの名。", duration: 5 },
        { type: "objective", text: "飼い葉桶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaiba", label: "飼い葉桶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaiba" }, volume: 0.6 },
        { type: "subtitle", text: "飼い葉桶に、馬の餌ではなく、人の、髪が詰まっている。まだ、湿っている。", duration: 5 },
        { type: "objective", text: "蹄鉄を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "teitetsu", label: "蹄鉄を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "teitetsu" }, volume: 0.6 },
        { type: "subtitle", text: "床の蹄鉄の跡が、通路の奥から、こちらへ、二本足の間隔で、続いている。", duration: 5 },
        { type: "objective", text: "鐘を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kane9", label: "鐘を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kane9" }, volume: 0.6 },
        { type: "subtitle", text: "鐘が、誰も触れずに、一回だけ鳴る。全ての馬が、同時に、いななく。", duration: 5 },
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
        { type: "subtitle", text: "馬房の扉が、一枚ずつ、内側から、蹴られる。木の割れる音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyuumu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、馬の頭だけが、馬房から、突き出る。首から下は、人の形。じっと、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyuumu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyuumu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyuumu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の馬房の扉が、内側から外れ、二本足で立つ何かが、蹄の音を、鳴らす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyuumu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyuumu2", visible: false },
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
        { type: "lights", group: "um", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の端から、二本足の蹄の音が、走り寄る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "um", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyuumu2", visible: true },
        { type: "move", target: "kyuumu2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyuumu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyuumu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyuumu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "厩舎の夜間見回り",
          text: "「馬房　十二」\n翌朝、十二番目の馬房の札に、あなたの名前が書かれていた。中には、人の足跡だけが、敷き藁に残っていた。",
        },
      ],
    })),
  ],
};
