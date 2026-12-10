import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「修学旅行の大部屋」の演出データ。
 * 点呼表 tenko → futon → shoji2 → oshiire の interact 連鎖、zone 発火の消灯、人影 hanchou / ichi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shugaku-ooheya-ca26",
  title: "修学旅行の大部屋",
  intro: [
    "消灯後の旅館。",
    "遠くで、友達の寝言。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "消灯後の大部屋。班長として、人数を数える。", duration: 5 },
        { type: "objective", text: "点呼表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenko", label: "点呼表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenko" }, volume: 0.6 },
        { type: "subtitle", text: "点呼表は、六名。布団は、七組。名前の書かれていない、七番目だけ、温かい。", duration: 5 },
        { type: "objective", text: "布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "七番目の布団の中から、寝息。数えるたびに、吐息が、あなたの首元に、寄る。", duration: 5 },
        { type: "objective", text: "障子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoji2", label: "障子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shoji2" }, volume: 0.6 },
        { type: "subtitle", text: "障子に、窓の外から、並んだ人影。全員が、七番目の布団の方を、向いている。", duration: 5 },
        { type: "objective", text: "押入れを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "oshiire", label: "押入れを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "oshiire" }, volume: 0.6 },
        { type: "subtitle", text: "押入れの襖の隙間から、「まだ、数えてない人」。声は、点呼表の、あなたの筆跡の名前。", duration: 5 },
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
        { type: "subtitle", text: "大部屋の電灯が、消灯時間の、チャイムで、落ちる。布団が、ひとりでに、めくれる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanchou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の上に、体育座りの生徒。顔を膝に埋めて、動かない。点呼のとき、返事をしなかった子。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanchou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanchou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ichi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "押入れの襖が、すっと開き、制服の女子が、這い出して、布団の列を、数えながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ichi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ichi", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下から、先生の足音。しかし、廊下には、誰もいない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ichi", visible: true },
        { type: "move", target: "ichi", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ichi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ichi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "修学旅行の大部屋",
          text: "「全員揃いましたか」\n翌朝の点呼で、班の人数は、七名と、記録された。名簿の七番目は、あなたの名前。みんな、それを、疑わなかった。",
        },
      ],
    })),
  ],
};
