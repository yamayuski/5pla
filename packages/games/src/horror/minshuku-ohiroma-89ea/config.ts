import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「民宿の大広間の膳」の演出データ。
 * 膳 zen1 → yadocho → zenretsu → kakejiku の interact 連鎖、zone 発火の襖、人影 okami / kyaku5、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "minshuku-ohiroma-89ea",
  title: "民宿の大広間の膳",
  intro: [
    "海沿いの民宿。",
    "遠くで、波の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "海沿いの民宿。一人旅の、夕食。", duration: 5 },
        { type: "objective", text: "あなたの膳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "zen1", label: "あなたの膳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zen1" }, volume: 0.6 },
        { type: "subtitle", text: "膳の上の魚が、あなたの顔を、見ている。付けられた札には、本日の宿泊客、の文字。", duration: 5 },
        { type: "objective", text: "宿帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yadocho", label: "宿帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yadocho" }, volume: 0.6 },
        { type: "subtitle", text: "宿帳の本日の欄。宿泊者、あなた一名。なのに、署名が、十二人分。", duration: 5 },
        { type: "objective", text: "膳の列を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zenretsu", label: "膳の列を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zenretsu" }, volume: 0.6 },
        { type: "subtitle", text: "膳の列。全て、箸が、あなたの方へ、揃えられている。湯気は、まだ、温かい。", duration: 5 },
        { type: "objective", text: "掛け軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛け軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の文字が、「お客様は、神様です」から、「お客様は、お供え」に変わる。", duration: 5 },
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
        { type: "subtitle", text: "大広間の襖が、一斉に、閉まる。波の音が、壁の向こうで、大きくなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "okami", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "大広間の端で、女将が、正座している。膳を運ぶ足音は、するのに、女将は、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "okami", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "okami", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku5", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "膳の向こうに、並んで座る客たち。全員が、箸を持ち、あなたを、じっと、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku5", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku5", visible: false },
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
        { type: "lights", group: "mo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "襖の向こうで、膳を運ぶ足音が、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku5", visible: true },
        { type: "move", target: "kyaku5", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku5", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku5" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku5" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "民宿の大広間の膳",
          text: "「ごゆっくり、どうぞ」\n翌朝、民宿の宿帳には、あなたの名前が、十三人目として、墨で記されていた。女将は、一度も、あなたを見なかった。",
        },
      ],
    })),
  ],
};
