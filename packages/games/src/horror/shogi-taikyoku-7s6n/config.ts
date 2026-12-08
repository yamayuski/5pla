import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「秒読み」の演出データ。
 * 照明 group room、盤 board、人影 opponent（最初から表示）、時計 clock、扉 door-shoji。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shogi-taikyoku-7s6n",
  title: "秒読み",
  intro: [
    "タイトル戦の夜。あなたは、対局を見守る記録係だ。",
    "秒読みの声は、静かな部屋でよく響く。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 6] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "記録係として、対局を見守る。対局者は、盤の向こうに端座している。", duration: 5 },
        { type: "objective", text: "対局を見守る" },
      ],
    },
    {
      id: "rec",
      when: { type: "interact", target: "record", label: "棋譜用紙を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "三十七手目まで。……そのあとの手は、まだ書かれていない。", duration: 5 },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 25 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "clock" }, volume: 0.5 },
        { type: "subtitle", text: "「三十秒」「十秒、……二十秒」。秒読みの声が、盤の向こうから。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "board1",
      when: { type: "interact", target: "board", label: "盤面を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "駒が、一つ、あなたの側の陣地に入り込んでいる。……持ち駒は、誰も持っていないはず。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "t2",
      when: { type: "time", at: 70 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "clock" }, volume: 0.5 },
        { type: "move", target: "opponent", to: [0, 0, 7.5], duration: 6 },
        { type: "subtitle", text: "「二十秒……三十」。さっきより、声が近い。", duration: 4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "opp-gone",
      when: { type: "lookAway", target: "opponent", minAngleDeg: 70 },
      requires: ["t2"],
      actions: [
        { type: "visible", target: "opponent", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "盤の向こうが、空いている。座布団だけが、温かい。", duration: 4 },
      ],
    },
    {
      id: "opp-back",
      when: { type: "after", trigger: "opp-gone", delay: 14 },
      actions: [
        { type: "visible", target: "opponent", visible: true },
        { type: "move", target: "opponent", to: [0, 0, 6.8], duration: 0.1 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "対局者は、さっきより盤に近い。顔は、まだ見えない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。暗闇の中で、時計の赤い数字だけが残る。「……一、二、三……」。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "lights-on",
      when: { type: "after", trigger: "lights", delay: 5 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "door", door: "door-shoji", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "door-shoji" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "障子が、ぴしゃりと閉まった。対局者が、ゆっくり、顔を上げる。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "記録を続ける" },
      ],
    },
    {
      id: "move",
      when: { type: "interact", target: "board", label: "最後の一手を記録する", maxDistance: 3 },
      requires: ["lights-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "thud", at: { node: "board" }, volume: 0.9 },
        { type: "move", target: "opponent", to: [0, 0, 6.6], duration: 0.5 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "「王手」。声が、耳元で。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "lights-on", delay: 35 },
      unless: ["move", "scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "clock" }, volume: 0.9 },
        { type: "move", target: "opponent", to: [0, 0, 6.6], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "秒読みが、ゼロになった。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "opponent", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["move", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "opponent" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "opponent" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "秒読み",
          text: "翌朝、対局は『対局者不在のため、不戦敗』と記録された。\n棋譜用紙の最終手は、あなたの字で、「▲同　記録係」と書かれていた。",
        },
      ],
    })),
  ],
};
