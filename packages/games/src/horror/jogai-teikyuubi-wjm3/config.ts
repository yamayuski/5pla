import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「除雪車の車庫」の演出データ。
 * interact 連鎖、zone 発火、人影 unten / unten2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jogai-teikyuubi-wjm3",
  title: "除雪車の車庫",
  intro: [
    "吹雪の夜。",
    "風が、窓を叩く。",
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
        { type: "subtitle", text: "吹雪の夜の除雪基地。待機室で、無線を聞く。", duration: 5 },
        { type: "objective", text: "除雪車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "josetsu", label: "除雪車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "josetsu" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、点呼の声。「第七除雪車、現在地、車庫前」。第七は、目の前にある。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "musen", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "除雪車のフロントガラスに、内側から、曇った手形。", duration: 5 },
        { type: "objective", text: "凍結防止剤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fukuro", label: "凍結防止剤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro" }, volume: 0.6 },
        { type: "subtitle", text: "凍結防止剤の袋が、全部、湿っている。融けたのは、雪ではない。", duration: 5 },
        { type: "objective", text: "日報を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippo", label: "日報を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nippo" }, volume: 0.6 },
        { type: "subtitle", text: "日報の今夜の欄。「運転手　あなた　走行距離　測定不能」。", duration: 5 },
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
        { type: "subtitle", text: "無線の雑音の中に、雪を掻く、金属の音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "unten", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車庫の入口に、雪まみれの運転手。窓の外から、あなたの待機室の窓を、じっと、覗いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "unten", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "unten", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "unten2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "除雪車のライトが、一斉に点灯。巨大な排雪板が、雪煙とともに、轟音で、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "unten2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "unten2", visible: false },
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
        { type: "lights", group: "jj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャッターが、轟音とともに閉まる。積もった雪が、扉を、塞いでいく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "unten2", visible: true },
        { type: "move", target: "unten2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "unten2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "unten2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "unten2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "除雪車の車庫",
          text: "「除雪、完了」\n翌朝、車庫の前の道は、きれいに、除雪されていた。排雪板の隅に、あなたの手袋が、挟まっていた。",
        },
      ],
    })),
  ],
};
