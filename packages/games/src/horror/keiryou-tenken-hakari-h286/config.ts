import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「体重計の目盛り」の演出データ。
 * interact 連鎖、zone 発火、人影 kensa / kensa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "keiryou-tenken-hakari-h286",
  title: "体重計の目盛り",
  intro: [
    "夜の健診センター。",
    "遠くで、計器の音。",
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
        { type: "subtitle", text: "夜の健診センター。体重計を、校正する。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taijuu", label: "体重計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "taijuu" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、ゆっくり、上がる。誰も、乗っていない。", duration: 5 },
        { type: "objective", text: "身長計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinchou", label: "身長計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinchou" }, volume: 0.6 },
        { type: "subtitle", text: "身長計の上端が、天井近くまで、上がっている。測定対象は、不在。", duration: 5 },
        { type: "objective", text: "視力検査表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shiryoku", label: "視力検査表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shiryoku" }, volume: 0.6 },
        { type: "subtitle", text: "視力検査表の最後の行。読み上げると、あなたの名前。", duration: 5 },
        { type: "objective", text: "更衣カーテンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "curtain2", label: "更衣カーテンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "curtain2" }, volume: 0.6 },
        { type: "subtitle", text: "更衣カーテンの下に、足。つま先は、こちらを、向いている。", duration: 5 },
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
        { type: "subtitle", text: "体重計の目盛りが、ぴく、と、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kensa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カーテンの影に、検査着の人影。体重計の前に、立ち、数字が、上がる、のを、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kensa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kensa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kensa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての計器が、一斉に、振り切れる。検査着の人影が、カーテンを突き破り、のしかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kensa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kensa2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "測定室の扉が、閉まる。体重計の数字が、あなたの体重に、一致する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kensa2", visible: true },
        { type: "move", target: "kensa2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kensa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kensa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "体重計の目盛り",
          text: "「測定、完了」\n翌朝、健診結果に、あなたの記録。「体重、ゼロ。身長、ゼロ」。",
        },
      ],
    })),
  ],
};
