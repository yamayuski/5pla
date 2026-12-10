import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ダムの管理棟」の演出データ。
 * 水位計 suii → gate → siren → mado8 の interact 連鎖、zone 発火の浸水、人影 mura / suibotsu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suidou-kyoku-valve-wmgm",
  title: "ダムの管理棟",
  intro: [
    "豪雨の夜、ダムの管理棟。",
    "遠くで、水の轟き。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.04, 0.045], density: 0.04 },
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
        { type: "subtitle", text: "豪雨の夜、無人のダム管理棟。放流を、確認する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計。単位が「人」。現在水位、千二百三十四人。放流しても、増え続ける。", duration: 5 },
        { type: "objective", text: "放流ゲートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gate", label: "放流ゲートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "gate" }, volume: 0.6 },
        { type: "subtitle", text: "ゲートを開ける。放流される水が、赤い。下流の村に、人の叫び声。", duration: 5 },
        { type: "objective", text: "警報サイレンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "siren", label: "警報サイレンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "siren" }, volume: 0.6 },
        { type: "subtitle", text: "サイレンが鳴る。「ダム湖の底から、全員、避難してください」。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado8", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado8" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の水面から、沈んだ村人が、一斉に、岸へ、歩き出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "管理棟が、水圧で、きしむ。窓という窓から、水が、染み込む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mura", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、ダム湖の水面に、沈んだ村の、人影。水の中から、立ったまま、こちらを見上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mura", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mura", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "suibotsu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゲートの暗がりから、ずぶ濡れの村人。「水没、水没」と呟き、這い寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "suibotsu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "suibotsu", visible: false },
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
        { type: "lights", group: "dm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水を滴らせて、全員が、階段を、上ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "suibotsu", visible: true },
        { type: "move", target: "suibotsu", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "suibotsu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suibotsu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suibotsu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ダムの管理棟",
          text: "「放流、完了」\n翌朝、ダム湖の水位は、変わらなかった。水面に、あなたの管理棟のヘルメットが、一つだけ、浮かんでいた。",
        },
      ],
    })),
  ],
};
