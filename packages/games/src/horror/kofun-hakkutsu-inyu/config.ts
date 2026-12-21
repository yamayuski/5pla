import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古墳の発掘テント」の演出データ。
 * 箱 hako → sokutei → nisshi → ishi の interact 連鎖、zone 発火のテント演出、人影 chosa / haniwa、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kofun-hakkutsu-inyu",
  title: "古墳の発掘テント",
  intro: [
    "夜明け前の古墳。",
    "土と、湿った草の匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.025 },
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
        { type: "subtitle", text: "調査の最終日。発掘テントで、出土品を、記録する。", duration: 5 },
        { type: "objective", text: "出土品の箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hako", label: "出土品の箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hako" }, volume: 0.6 },
        { type: "subtitle", text: "箱の副葬品が、数えるたび、一つ多い。増えた一つは、新しい土の、人の指。", duration: 5 },
        { type: "objective", text: "計測台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sokutei", label: "計測台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sokutei" }, volume: 0.6 },
        { type: "subtitle", text: "計測台の頭骨に、あなたの背丈の、目盛りが、刻まれている。", duration: 5 },
        { type: "objective", text: "日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nisshi", label: "日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の最後の頁。昨日の日付で、「石室に入った者、一名。出てこない」。", duration: 5 },
        { type: "objective", text: "石室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ishi", label: "石室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ishi" }, volume: 0.6 },
        { type: "subtitle", text: "石室の入口の石が、少しだけ、ずれている。内側から、土を、掻く音。", duration: 5 },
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
        { type: "subtitle", text: "テントの布が、内側へ、ふくらむ。ランタンが、順に、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chosa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "テントの隅に、作業着の調査員。土をかぶったまま、背を向けて、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chosa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chosa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haniwa", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石室の闇から、土まみれの人影。目だけが、くぼんだ穴のまま、床を、滑る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haniwa", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haniwa", visible: false },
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
        { type: "lights", group: "kf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "石室の中から、足音が、ゆっくり、出てくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haniwa", visible: true },
        { type: "move", target: "haniwa", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haniwa", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haniwa" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haniwa" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古墳の発掘テント",
          text: "「発掘調査報告書」\n翌年の報告書に、石室から出土した、二体目の人骨が、載った。鑑定は、現代人。身元は、あなた。",
        },
      ],
    })),
  ],
};
