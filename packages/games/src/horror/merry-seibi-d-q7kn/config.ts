import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遊園地のメリーゴーラウンド整備」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo2 / uma3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "merry-seibi-d-q7kn",
  title: "遊園地のメリーゴーラウンド整備",
  intro: [
    "閉園後の遊園地。",
    "遠くで、オルゴールの調べ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "閉園後の遊園地。木馬を、点検する。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seigyo", label: "制御盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の運転記録。毎晩、午前零時に、無人で、起動している。三十年間。", duration: 5 },
        { type: "objective", text: "木馬を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uma2", label: "木馬を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "uma2" }, volume: 0.6 },
        { type: "subtitle", text: "木馬の数は、二十一。最後の一頭の名札は、手書きで、あなたの名前。", duration: 5 },
        { type: "objective", text: "オルゴールを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "orugoru", label: "オルゴールを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "orugoru" }, volume: 0.6 },
        { type: "subtitle", text: "オルゴールの底に、小さな文字。「止めると、降りられない」。", duration: 5 },
        { type: "objective", text: "鏡の柱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagami4", label: "鏡の柱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami4" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の柱に映る木馬の背に、全て、人が乗っている。振り向くと、空の鞍。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "オルゴールの音が、勝手に鳴り出す。木馬が、ゆっくり、回り始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "木馬の一頭に、小さな子が、跨がっている。回っていないのに、体だけ、ぐるぐると、回っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "uma3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての木馬が、一斉に、嘶く。その背から、ずるりと、白い手が、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "uma3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "uma3", visible: false },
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
        { type: "lights", group: "mg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "回転の速度が、上がっていく。出口が、遠ざかる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "uma3", visible: true },
        { type: "move", target: "uma3", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "uma3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uma3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uma3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遊園地のメリーゴーラウンド整備",
          text: "「もう一周、乗って」\n翌朝、メリーゴーラウンドの木馬は二十一頭に増えていた。最後の一頭は、あなたの顔だった。",
        },
      ],
    })),
  ],
};
