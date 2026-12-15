import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「石炭列車の機関室」の演出データ。
 * interact 連鎖、zone 発火、人影 sr-hito / sr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekitan-ressha-k4-q7mj",
  title: "石炭列車の機関室",
  intro: [
    "夜の機関車庫。",
    "ボイラーの、低い、うなり。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "見学の夜、整備庫の機関車に乗り込む。", duration: 5 },
        { type: "objective", text: "ボイラーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boiler", label: "ボイラーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "boiler" }, volume: 0.6 },
        { type: "subtitle", text: "石炭箱の石炭が、少しずつ、減っている。くべる音は、ない。", duration: 5 },
        { type: "objective", text: "圧力計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "atsu", label: "圧力計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "atsu" }, volume: 0.6 },
        { type: "subtitle", text: "汽笛の紐が、ひとりでに、引かれる。長い、悲鳴のような音。", duration: 5 },
        { type: "objective", text: "石炭箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sekitan", label: "石炭箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sekitan" }, volume: 0.6 },
        { type: "subtitle", text: "ボイラーの扉の隙間に、顔の影が、揺れる。", duration: 5 },
        { type: "objective", text: "汽笛の紐を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kiteki", label: "汽笛の紐を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kiteki" }, volume: 0.6 },
        { type: "subtitle", text: "機関車が、ゴトン、と、前に動いた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "圧力計の針が、じりじり、上がっている。火は、落とされたはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機関車の奥、煤けた制服の人影。スコップで、石炭を、ひたすら、くべ続ける。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "煤だらけの人影が、スコップを振り上げる。顔は、燃える石炭、そのもの。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sr-hito2", visible: false },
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
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "庫の大扉が、軋みながら閉まる。蒸気で、出口が、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sr-hito2", visible: true },
        { type: "move", target: "sr-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "石炭列車の機関室",
          text: "「出発進行」\n翌朝の車庫。機関車の火室に、真新しい制帽。あなたのサイズ、ぴったり。",
        },
      ],
    })),
  ],
};
