import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「宝くじ売り場の当選番号」の演出データ。
 * interact 連鎖、zone 発火、人影 tk2-hito / tk2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takarakuji-uriba-tsuki-ichiban-a9x-0vof",
  title: "宝くじ売り場の当選番号",
  intro: [
    "閉店後の売り場。",
    "掲示灯の、微かな、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "閉店後の売り場。決算の、確認。", duration: 5 },
        { type: "objective", text: "当選番号を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bangou", label: "当選番号を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "bangou" }, volume: 0.6 },
        { type: "subtitle", text: "当選番号。一桁目が、あなたの誕生日の、年。二桁目が、月。", duration: 5 },
        { type: "objective", text: "窓口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "madoguchi", label: "窓口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "madoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "抽選機のハンドルが、勝手に回る。玉が、ひとつ、転がり出る。「命」と、書いてある。", duration: 5 },
        { type: "objective", text: "抽選機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chusen", label: "抽選機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "chusen" }, volume: 0.6 },
        { type: "subtitle", text: "くじの束。全部、あなたの、名前で、購入済み。購入日は、未来。", duration: 5 },
        { type: "objective", text: "くじの束を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kuji", label: "くじの束を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kuji" }, volume: 0.6 },
        { type: "subtitle", text: "窓口のガラスに、息で曇った、文字。「おめでとう　一等　あなた」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ちりん。掲示の数字が、ひとつ、書き換わった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tk2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の向こうの、制服の売り子の人影。笑顔のまま、紙幣を数え続ける。数える紙は、全部、あなたの顔写真。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tk2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tk2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tk2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口のガラスが、ひび割れる。人影が、くじの束を、握りしめ、あなたの顔に押し当てる。「大当たり」。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tk2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tk2-hito2", visible: false },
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
        { type: "lights", group: "tk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "売り場のシャッターが、降りる。番号の掲示が、最後の一桁を、書き込もうと、動く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tk2-hito2", visible: true },
        { type: "move", target: "tk2-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tk2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "宝くじ売り場の当選番号",
          text: "「一等、当選です」\n翌朝、宝くじ売り場の窓口に、換金待ちの、当選券。名義は、あなた。賞金は、あなた自身。",
        },
      ],
    })),
  ],
};
