import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社員食堂の閉店点検」の演出データ。
 * 食券機 kenbaiki → henkyaku → menu2 → counter3 の interact 連鎖、zone 発火の消灯、人影 shain / shain2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokudou-kanshi-mm7r",
  title: "社員食堂の閉店点検",
  intro: [
    "閉店後の社員食堂。",
    "遠くで、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.06, 0.055, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の社員食堂。食券機の売上を、締める。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenbaiki", label: "食券機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenbaiki" }, volume: 0.6 },
        { type: "subtitle", text: "通し番号が、一つ、飛んでいる。飛んだ番号の食券は、あなたの席に、置かれている。", duration: 5 },
        { type: "objective", text: "返却口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "henkyaku", label: "返却口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却口のトレイ。全員、完食。ただし、一つだけ、箸に、髪の毛が、巻かれている。", duration: 5 },
        { type: "objective", text: "メニュー看板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "menu2", label: "メニュー看板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "menu2" }, volume: 0.6 },
        { type: "subtitle", text: "メニュー看板が、書き換わる。「本日の定食：あなた　限定一食」。", duration: 5 },
        { type: "objective", text: "配膳カウンターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "counter3", label: "配膳カウンターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "counter3" }, volume: 0.6 },
        { type: "subtitle", text: "配膳カウンターに、湯気の立つ、定食。箸が、あなたの方へ、揃えて置かれる。", duration: 5 },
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
        { type: "subtitle", text: "食堂の照明が、全て、落ちる。券売機の、ボタンが、一斉に、点く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shain", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食堂の端の席に、スーツの社員。食券を握りしめ、箸を持ったまま、じっと、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shain", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shain", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shain2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "配膳カウンターの奥から、トレイを持った人影が、ぬっと立つ。トレイの上は、あなたの、持ち物。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shain2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shain2", visible: false },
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
        { type: "lights", group: "sd2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "カウンターの奥から、食器の触れ合う音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shain2", visible: true },
        { type: "move", target: "shain2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shain2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shain2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shain2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社員食堂の閉店点検",
          text: "「いただきます」\n翌朝、食堂のメニューの欄には、「完売」の札が、かかっていた。食券の通し番号は、あなたの社員番号だった。",
        },
      ],
    })),
  ],
};
