import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難小屋」の演出データ。
 * ストーブ stove（調べて薪をくべる。灯りは放っておくと弱まる）、無線機 radio、入口 hut-door、北のガラス戸の外の watcher、
 * 入口の外の hiker。フック：stoke / stoveDie（stoveDie 後は灯りが戻らない）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hut-radio-8x2p",
  title: "避難小屋",
  intro: [
    "霧に巻かれて、日没前に稜線の避難小屋へ逃げこんだ。同行者は、いない。",
    "ストーブの火を絶やさなければ、朝まではもつ。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.0, 2.4] },
  fog: { color: [0.03, 0.035, 0.04], density: 0.02 },
  ambient: { intensity: 0.05, color: [0.7, 0.8, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 40, range: 8, color: [1, 0.95, 0.85] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "風の音。ストーブの火が弱まるたび、小屋の闇が濃くなる。", duration: 5 },
        { type: "objective", text: "ストーブに薪をくべ続ける（E）" },
      ],
    },
    {
      id: "stoke",
      when: { type: "interact", target: "stove", label: "薪をくべる", maxDistance: 2.4 },
      once: false,
      actions: [{ type: "custom", name: "stoke" }],
    },
    // ---- 小さな異変 ----
    {
      id: "radio-on",
      when: { type: "time", at: 50 },
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.7 },
        { type: "subtitle", text: "電源の入っていない無線機が、ノイズを吐き始めた。", duration: 5 },
        { type: "objective", text: "無線機を確かめる" },
      ],
    },
    {
      id: "radio-listen",
      when: { type: "interact", target: "radio", label: "無線を聞く", maxDistance: 2.4 },
      requires: ["radio-on"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "radio" }, volume: 0.9 },
        { type: "subtitle", text: "無線「……こちら、遭難者。小屋の、前です。……戸を、開けてください」", duration: 7 },
        { type: "heartbeat", bpm: 80 },
        { type: "objective", text: "ストーブに薪をくべ続ける（E）" },
      ],
    },
    {
      id: "watcher-show",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "watcher", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "ガラス戸の外、霧の中に、人が立っている。ずっと、こちらを見ている。", duration: 6 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "watcher-gone",
      when: { type: "lookAway", target: "watcher", minAngleDeg: 70 },
      requires: ["watcher-show"],
      actions: [{ type: "visible", target: "watcher", visible: false }, { type: "sound", sound: "knock", at: { node: "hut-door" }, volume: 0.7 }],
    },
    {
      id: "knock-1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "hut-door" }, volume: 0.9 },
        { type: "subtitle", text: "コン、コン。心得の貼り紙には「返事をしないこと」。", duration: 5 },
        { type: "drone", level: 0.2 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "fire-dies",
      when: { type: "time", at: 205 },
      actions: [
        { type: "custom", name: "stoveDie" },
        { type: "sound", sound: "rumble", at: { node: "stove" }, volume: 0.6 },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "薪が湿っている。火が、ふっと消えた。ライトの光だけが頼りになる。", duration: 6 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "door-open",
      when: { type: "after", trigger: "fire-dies", delay: 18 },
      actions: [
        { type: "door", door: "hut-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "hut-door" }, volume: 0.9 },
        { type: "visible", target: "hiker", visible: true },
        { type: "sound", sound: "breath", at: { node: "hiker" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "閂をかけたはずの戸が、ひとりでに開いた。赤いヤッケの人が、敷居の外に立っている。", duration: 7 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "hiker", maxAngleDeg: 20, maxDistance: 10 },
      requires: ["door-open"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "hiker" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "hiker", visible: true }, { type: "jumpscare", figure: "hiker" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難小屋",
          text: "翌朝、山岳救助隊は避難小屋のストーブの前で、凍えた登山者を発見した。\n小屋の外の霧の岩場には、赤いヤッケの足跡が、戸口から一歩も離れずに続いていた。",
        },
      ],
    })),
  ],
};
