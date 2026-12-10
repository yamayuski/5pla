import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製紙工場の乾燥ロール」の演出データ。
 * ロール roll2 → seigyo → kami → kansou の interact 連鎖、zone 発火のライン起動、人影 kojo / kamimen、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seishi-koujou-tg13",
  title: "製紙工場の乾燥ロール",
  intro: [
    "止まった製紙工場。",
    "乾いた紙の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.02 },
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
        { type: "subtitle", text: "止まった製紙工場。最後の巻取りを、確認する。", duration: 5 },
        { type: "objective", text: "ロールを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "roll2", label: "ロールを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "roll2" }, volume: 0.6 },
        { type: "subtitle", text: "巻き取り紙の端に、うっすら、顔の透かし。あなたの知っている、誰かの顔。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seigyo", label: "制御盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の記録。「乾燥温度　三十六度。巻取り原料　人」。", duration: 5 },
        { type: "objective", text: "紙の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kami", label: "紙の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kami" }, volume: 0.6 },
        { type: "subtitle", text: "紙の山を崩すと、全ての紙に、同じ顔。目が、少しずつ、こちらを向く。", duration: 5 },
        { type: "objective", text: "乾燥機の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kansou", label: "乾燥機の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kansou" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥機の窓に、手形。内側から。べったりと、紙の繊維を、引きずっている。", duration: 5 },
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
        { type: "subtitle", text: "ラインが、突然、動き出す。ロールが、一斉に、回転する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kojo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "乾燥機の脇に、作業服の人影。紙の束を抱えたまま、動かない。手に、顔が、貼りついている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kojo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kojo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kamimen", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "製紙ラインの奥から、紙で出来た人影。表面に、無数の顔が、すき込まれ、軋みながら、歩く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kamimen", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kamimen", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "機械音の合間に、紙を、裂く音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kamimen", visible: true },
        { type: "move", target: "kamimen", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kamimen", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamimen" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamimen" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製紙工場の乾燥ロール",
          text: "「新製品のお知らせ」\n翌月、新発売の高級和紙の透かしに、見覚えのある顔が、入っていた。どの店でも、よく売れた。",
        },
      ],
    })),
  ],
};
