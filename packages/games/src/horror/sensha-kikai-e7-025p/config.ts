import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洗車機の中の白いもの」の演出データ。
 * interact 連鎖、zone 発火、人影 sn-hito / sn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sensha-kikai-e7-025p",
  title: "洗車機の中の白いもの",
  intro: [
    "夜の洗車場。",
    "水と、ブラシの、低い音。",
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
        { type: "subtitle", text: "コイン洗車場。車に乗ったまま、洗車機に入る。", duration: 5 },
        { type: "objective", text: "洗車ブラシを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "burashi", label: "洗車ブラシを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "burashi" }, volume: 0.6 },
        { type: "subtitle", text: "車内の窓の内側に、小さな手形。さっきまで、なかった。", duration: 5 },
        { type: "objective", text: "軽自動車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuruma", label: "軽自動車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "泡が、窓を伝う。形が、顔に、見える。", duration: 5 },
        { type: "objective", text: "料金機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ryokin", label: "料金機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "ryokin" }, volume: 0.6 },
        { type: "subtitle", text: "料金機が勝手にコインを吐く。「延長」の表示。", duration: 5 },
        { type: "objective", text: "排水溝を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "haisui", label: "排水溝を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "haisui" }, volume: 0.6 },
        { type: "subtitle", text: "排水溝に、長い髪が、流れていく。逆向きに。", duration: 5 },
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
        { type: "subtitle", text: "ブラシが、止まらない位置で、車を、探している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブースの奥、泡まみれの人影。ブラシの間から、じっと、あなたの車を見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "泡だらけの人影が、ボンネットに飛び乗る。フロントガラスに、顔が、べたりと、張りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sn-hito2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャッターが降りる。洗車機が、止まらなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sn-hito2", visible: true },
        { type: "move", target: "sn-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洗車機の中の白いもの",
          text: "「洗車、終わりました」\n翌朝の洗車場。軽自動車は、ぴかぴか。運転席は、空。ワイパーに、あなたの、手袋。",
        },
      ],
    })),
  ],
};
