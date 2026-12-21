import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜行列車の寝台」の演出データ。
 * interact 連鎖、zone 発火、人影 rinseki / rinseki2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuukou-ressha-dashi-5n2x",
  title: "夜行列車の寝台",
  intro: [
    "夜行列車の車内。",
    "遠くで、レールの継ぎ目の音。",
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
        { type: "subtitle", text: "夜行列車の貸切車両。寝台で、目を覚ます。", duration: 5 },
        { type: "objective", text: "寝台のカーテンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "curtain4", label: "寝台のカーテンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "curtain4" }, volume: 0.6 },
        { type: "subtitle", text: "隣のカーテンの隙間に、足。つま先が、こちらを、向いて、動いている。", duration: 5 },
        { type: "objective", text: "洗面台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senmen2", label: "洗面台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "senmen2" }, volume: 0.6 },
        { type: "subtitle", text: "洗面台の鏡に、もう一人。振り向くと、いない。", duration: 5 },
        { type: "objective", text: "車窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sousou", label: "車窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "sousou" }, volume: 0.6 },
        { type: "subtitle", text: "車窓の外に、並走する、列車。窓に、乗客が、全員、こちらを、見ている。", duration: 5 },
        { type: "objective", text: "連結部の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijoudoa", label: "連結部の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "hijoudoa" }, volume: 0.6 },
        { type: "subtitle", text: "連結部の扉が、勝手に、開閉する。向こうの車両から、足音。", duration: 5 },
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
        { type: "subtitle", text: "車両が、ごとん、と、揺れた。隣の寝台が、ぎし、と、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rinseki", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の先に、浴衣の乗客。寝台に、腰掛け、足を、ぶらぶらと、揺らしている。顔は、闇。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rinseki", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rinseki", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rinseki2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての寝台のカーテンが、同時に、開く。無数の乗客が、一斉に、起き上がり、のしかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rinseki2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rinseki2", visible: false },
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
        { type: "lights", group: "yr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車両の扉が、全て、施錠される。列車が、トンネルに、入る。窓に、無数の顔。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rinseki2", visible: true },
        { type: "move", target: "rinseki2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rinseki2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinseki2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinseki2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜行列車の寝台",
          text: "「ご乗車、ありがとうございます」\n翌朝、終着駅の清掃員が、寝台に、あなたの靴と、切符を、見つけた。",
        },
      ],
    })),
  ],
};
