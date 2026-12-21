import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給食室の寸胴」の演出データ。
 * interact 連鎖、zone 発火、人影 chourishi / chourishi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuukan-tsuukai-wtd7",
  title: "給食室の寸胴",
  intro: [
    "夜の学校の給食室。",
    "遠くで、水道の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の学校。給食室の衛生点検。", duration: 5 },
        { type: "objective", text: "寸胴鍋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sundou", label: "寸胴鍋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sundou" }, volume: 0.6 },
        { type: "subtitle", text: "寸胴鍋の蓋が、熱い。中から、人の鼻歌が、聞こえる。", duration: 5 },
        { type: "objective", text: "調理台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chouri", label: "調理台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chouri" }, volume: 0.6 },
        { type: "subtitle", text: "調理台の上に、昨日の給食の、おぼんの数。児童数より、一つ、多い。", duration: 5 },
        { type: "objective", text: "食器かごを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kago", label: "食器かごを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "食器かごのスプーンが、一本、ひとりでに、鳴る。", duration: 5 },
        { type: "objective", text: "献立表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kondate", label: "献立表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kondate" }, volume: 0.6 },
        { type: "subtitle", text: "献立表の今日の欄。「ひき肉の、おすそ分け　あなた」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鍋が、ことこと、鳴る。湯気が、一筋、立つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chourishi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "調理台の奥に、白衣と帽子の人影。鍋に向かい、お玉を、ゆっくり回している。顔は、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chourishi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chourishi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chourishi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "寸胴の蓋が、吹き飛ぶ。湯気の中から、お玉を持つ無数の手が、あなたへ、スープを、注ぎ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chourishi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chourishi2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鍋の湯気が、部屋を満たす。出口の扉が、見えなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chourishi2", visible: true },
        { type: "move", target: "chourishi2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chourishi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給食室の寸胴",
          text: "「いただきます」\n翌朝、給食室の寸胴鍋は、空だった。洗い場の栄養士の名札が、一枚、増えていた。あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
