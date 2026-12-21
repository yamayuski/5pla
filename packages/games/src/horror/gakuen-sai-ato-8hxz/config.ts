import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学園祭の片付けの教室」の演出データ。
 * 矢印 yajirushi → danbo2 → chinori → anmaku の interact 連鎖、zone 発火のBGM、人影 obake / obake2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakuen-sai-ato-8hxz",
  title: "学園祭の片付けの教室",
  intro: [
    "学園祭の翌朝の教室。",
    "遠くで、片付けの声が、途絶える。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.03, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "学園祭の翌朝。お化け屋敷の教室を、片付ける。", duration: 5 },
        { type: "objective", text: "矢印を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yajirushi", label: "矢印を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yajirushi" }, volume: 0.6 },
        { type: "subtitle", text: "床の矢印が、増えている。全ての矢印が、教室の奥の暗幕を、指している。", duration: 5 },
        { type: "objective", text: "段ボールの壁を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "danbo2", label: "段ボールの壁を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "danbo2" }, volume: 0.6 },
        { type: "subtitle", text: "段ボールの壁に、手形。血のりではない。指の数が、六本。", duration: 5 },
        { type: "objective", text: "血のりを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chinori", label: "血のりを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chinori" }, volume: 0.6 },
        { type: "subtitle", text: "血のりのバケツは、空。壁の赤い滴は、まだ、新しい。滴る音が、後ろから。", duration: 5 },
        { type: "objective", text: "暗幕を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "anmaku", label: "暗幕を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "anmaku" }, volume: 0.6 },
        { type: "subtitle", text: "暗幕の裏の、順路の、ゴールの看板。「あなたは、一人目の、お客様」。", duration: 5 },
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
        { type: "subtitle", text: "教室のスピーカーから、お化け屋敷のBGMが、突然、流れる。悲鳴の効果音が、重なる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obake", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室の隅に、お化け役の白装束。脅かし役の生徒のはずが、全員、帰ったあと。立ったまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obake", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obake", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "obake2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗幕が、ふわりと、めくれ、中から、白装束の、本物が、順路を、逆走してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "obake2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "obake2", visible: false },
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
        { type: "lights", group: "gs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗幕の向こうで、順路を歩く足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "obake2", visible: true },
        { type: "move", target: "obake2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "obake2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obake2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obake2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学園祭の片付けの教室",
          text: "「ご来場、ありがとうございました」\n翌朝、3年B組の出し物の、来場者数は、一人増えていた。入場記録の最後に、あなたの、名前があった。",
        },
      ],
    })),
  ],
};
