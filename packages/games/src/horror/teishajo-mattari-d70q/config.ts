import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貨客船のデッキ」の演出データ。
 * interact 連鎖、zone 発火、人影 jousya / jousya2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "teishajo-mattari-d70q",
  title: "貨客船のデッキ",
  intro: [
    "深夜の貨客船のデッキ。",
    "波と、機関の振動。",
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
        { type: "subtitle", text: "深夜の貨客船。デッキを、点検する。", duration: 5 },
        { type: "objective", text: "乗客名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jouhyou", label: "乗客名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jouhyou" }, volume: 0.6 },
        { type: "subtitle", text: "名簿は、四十名。数え直すと、四十一。最後の名前は、濡れて、にじんでいる。", duration: 5 },
        { type: "objective", text: "救命胴衣の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyuumei", label: "救命胴衣の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyuumei" }, volume: 0.6 },
        { type: "subtitle", text: "救命胴衣の箱が、空。全て、手摺りの人影が、着ている。", duration: 5 },
        { type: "objective", text: "手摺りを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tesuri", label: "手摺りを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "手摺りに、濡れた手形。外から、内へ。這い上がった跡。", duration: 5 },
        { type: "objective", text: "船鐘を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kane", label: "船鐘を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "kane" }, volume: 0.6 },
        { type: "subtitle", text: "船鐘が、独りでに、一度、鳴る。誰も、触れていない。", duration: 5 },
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
        { type: "subtitle", text: "霧が、デッキに、満ちる。船の汽笛が、遠くで、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jousya", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "手摺りの前に、乗客。暗い海を、見つめたまま、足元から、水が、滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jousya", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jousya", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jousya2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船鐘が、鳴り響く。手摺りの全ての人影が、同時に、こちらを、振り向き、海に、引きずり込もうと、手を伸ばす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jousya2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jousya2", visible: false },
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
        { type: "lights", group: "tj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "霧の中、手摺りの人影が、一歩、デッキに、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jousya2", visible: true },
        { type: "move", target: "jousya2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jousya2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jousya2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jousya2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貨客船のデッキ",
          text: "「とうちゃく、しました」\n翌朝、寄港した貨客船の名簿は、四十二名になっていた。最後の名前の欄は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
