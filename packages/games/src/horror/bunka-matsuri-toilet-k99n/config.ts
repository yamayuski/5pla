import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学校の旧校舎の西階段」の演出データ。
 * interact 連鎖、zone 発火、人影 seito / seito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bunka-matsuri-toilet-k99n",
  title: "学校の旧校舎の西階段",
  intro: [
    "取り壊し前の旧校舎。",
    "遠くで、風の抜ける、音。",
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
        { type: "subtitle", text: "取り壊し前の旧校舎。備品を、運び出す。", duration: 5 },
        { type: "objective", text: "踊り場の鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami9", label: "踊り場の鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagami9" }, volume: 0.6 },
        { type: "subtitle", text: "段数の札「十二段」。しかし、あなたが昇った段は、十三。", duration: 5 },
        { type: "objective", text: "段数の札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dansuu", label: "段数の札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dansuu" }, volume: 0.6 },
        { type: "subtitle", text: "備品の山に、名札。生徒の上履き。持ち主は、全員、あなたの学年。", duration: 5 },
        { type: "objective", text: "備品の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bihin", label: "備品の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "bihin" }, volume: 0.6 },
        { type: "subtitle", text: "非常灯が、緑から赤に変わる。階段が、一段、増える音。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijoutou", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hijoutou" }, volume: 0.6 },
        { type: "subtitle", text: "踊り場の鏡に、あなたと、もう一人、制服姿の、あなたが映る。", duration: 5 },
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
        { type: "subtitle", text: "階段の上から、足音が、一歩、降りる。数を、数える声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "階段を、ゆっくり、数えながら、降りてくる生徒。数が、一つ、足りない。足りない所で、立ち止まる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "階段の全ての段から、制服の手が、突き出す。鏡の中の生徒が、鏡から、這い出した。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito2", visible: false },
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
        { type: "lights", group: "bm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段の数が、あなたの足の下で、また、一段、増える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito2", visible: true },
        { type: "move", target: "seito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学校の旧校舎の西階段",
          text: "「十三段目、みつけた」\n取り壊し後の旧校舎の図面には、西階段の段数が、十三と記されていた。誰も、そこを、降りた者は、いない。",
        },
      ],
    })),
  ],
};
