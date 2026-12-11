import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビルの非常階段の踊り場」の演出データ。
 * 階数表示 kaisuu → shouka → hijobell → tesuri の interact 連鎖、zone 発火の点滅、人影 kaidan-hito / kaidan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuukaan-tosho-03r7",
  title: "ビルの非常階段の踊り場",
  intro: [
    "深夜の雑居ビルの非常階段。",
    "遠くで、エレベーターの動く音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.035 },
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
        { type: "subtitle", text: "深夜の雑居ビル。非常階段の、消火器を点検する。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaisuu", label: "階数表示を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaisuu" }, volume: 0.6 },
        { type: "subtitle", text: "階数表示「七階」。さっきは「五階」。階段は、まだ、一階分しか、降りていない。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shouka", label: "消火器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shouka" }, volume: 0.6 },
        { type: "subtitle", text: "消火器の使用期限が、明日の日付に。ピンが外れ、誰かが、さっき、使った跡。", duration: 5 },
        { type: "objective", text: "非常ベルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hijobell", label: "非常ベルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hijobell" }, volume: 0.6 },
        { type: "subtitle", text: "非常ベルの、ガラスが、割れている。誰かが、押した。音は、鳴らない。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "手すりに、手形が、並ぶ。全て、降りる方向に、つかんでいる。下から、上がる足音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "非常階段の全ての照明が、ちかちか、点滅する。足音が、上と下から、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaidan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "踊り場の下の階段に、立つ人影。見上げたまま、動かない。足音だけが、一段ずつ、上がってくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaidan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaidan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaidan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "非常口の扉が、内側から、開く。上の階の闇から、四つん這いで、階段を、降りてくる、人。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaidan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaidan-hito2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "上と下の階から、同時に、足音が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaidan-hito2", visible: true },
        { type: "move", target: "kaidan-hito2", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaidan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaidan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaidan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビルの非常階段の踊り場",
          text: "「十三階です」\n翌朝、雑居ビルの非常階段の、踊り場に、消火器だけが残されていた。階数表示は「十三」で、止まっていた。",
        },
      ],
    })),
  ],
};
