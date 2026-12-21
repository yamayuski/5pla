import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地下鉄保線の終電後点検」の演出データ。
 * interact 連鎖、zone 発火、人影 hosen-kage / hosen-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chikatetsu-hosen-yztz",
  title: "地下鉄保線の終電後点検",
  intro: [
    "終電後の地下鉄。",
    "レールの、きしむ音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "終電後の地下鉄。継ぎ目を、点検していく。", duration: 5 },
        { type: "objective", text: "継ぎ目検査票を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsugime", label: "継ぎ目検査票を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsugime" }, volume: 0.6 },
        { type: "subtitle", text: "検査票に、見覚えのない筆跡の記入。「ひと」と、一文字。", duration: 5 },
        { type: "objective", text: "非常電話を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hijo", label: "非常電話を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "hijo" }, volume: 0.6 },
        { type: "subtitle", text: "非常電話が、鳴る。取ると、レールを、叩く音だけ。", duration: 5 },
        { type: "objective", text: "待避所を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "taihi", label: "待避所を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "taihi" }, volume: 0.6 },
        { type: "subtitle", text: "待避所の中、立ち尽くす影。ライトの光は、すり抜ける。", duration: 5 },
        { type: "objective", text: "信号機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shingo", label: "信号機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shingo" }, volume: 0.6 },
        { type: "subtitle", text: "信号機が、赤に、変わる。通過予定の時刻は、ない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くで、車輪の軋む音。終電は、もう、通過した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hosen-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トンネルの奥、線路の上に、作業服の人影。ヘルメットのライトが、こちらを、向いて、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hosen-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hosen-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hosen-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "背後から、轟音。ヘッドライトが、闇を裂く。運転席には、誰もいない車両が、全速で、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hosen-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hosen-kage2", visible: false },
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
        { type: "lights", group: "ch", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の出口側の鉄扉が、ばたん、と、閉ざされる。奥から、レールの振動が、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ch", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hosen-kage2", visible: true },
        { type: "move", target: "hosen-kage2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hosen-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosen-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosen-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地下鉄保線の終電後点検",
          text: "「つぎは、あなた」\n翌朝、保線の日誌には、終電後の通過列車、一本。「回送」の文字の横に、あなたの名前があった。",
        },
      ],
    })),
  ],
};
