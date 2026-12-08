import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「徒競走」の演出データ。
 * 校庭灯 group ground、ゴール灯 group goal、号砲の看板 gun（interact）、人影 r1〜r4 / tapeman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "undokai-y3fh",
  title: "徒競走",
  intro: [
    "運動会の前夜の校庭。徒競走のコースの確認を、担任に頼まれた。",
    "夜の校庭は、思ったより、広い。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 30] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.008 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "運動会の前夜。担任に頼まれて、徒競走のコースの確認をしに来た。", duration: 5 },
        { type: "objective", text: "号砲を鳴らして、五十メートルを走ってみる" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gun", label: "号砲を鳴らす", maxDistance: 3 },
      unless: ["g2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 1.0 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "パァン。号砲。……隣のレーンから、もう一人分の足音が聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
        { type: "visible", target: "r1", visible: true },
      ],
    },
    {
      id: "auto-g",
      when: { type: "time", at: 40 },
      unless: ["g1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで号砲が鳴った。誰も、押していないのに。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
        { type: "visible", target: "r1", visible: true },
      ],
    },
    {
      id: "r-gone",
      when: { type: "lookAway", target: "r1", minAngleDeg: 65 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "r1", visible: false },
        { type: "visible", target: "r2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "走者の足音が、もうすぐ後ろまで、来ている。", duration: 5 },
      ],
    },
    {
      id: "g2",
      when: { type: "interact", target: "gun", label: "号砲を鳴らす", maxDistance: 3 },
      requires: ["r-gone"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 1.0 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.8 },
        { type: "visible", target: "r3", visible: true },
        { type: "subtitle", text: "もう一度の号砲。足音が、二人分、三人分と、重なる。……全員、あなたと、同じ歩幅。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "r4",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "r4", visible: true },
        { type: "visible", target: "r2", visible: false },
        { type: "lights", group: "ground", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "face", target: "r3" },
        { type: "face", target: "r4" },
        { type: "subtitle", text: "校庭の照明が、落ちた。隣のレーンに立つ全員が、こちらを向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "ゴールまで走る" },
      ],
    },
    {
      id: "goal",
      when: { type: "time", at: 175 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "goal", on: true },
        { type: "visible", target: "tapeman", visible: true },
        { type: "face", target: "tapeman" },
        { type: "sound", sound: "whisper", at: { node: "tapeman" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ゴールの灯りが点いた。テープを持った人が、笑っている。……テープは、張られていない。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tapeman", maxAngleDeg: 22, maxDistance: 24 },
      requiresAny: ["goal"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tapeman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tapeman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "徒競走",
          text: "翌朝の運動会、徒競走のコースには、六人分のスタートラインが、白線で引き直されていた。\n五人しか、出場者はいなかった。",
        },
      ],
    })),
  ],
};
