import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「時計修理工房の鳩時計」の演出データ。
 * interact 連鎖、zone 発火、人影 shokunin / shokunin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tokei-shuuri-kou-m105",
  title: "時計修理工房の鳩時計",
  intro: [
    "古い時計修理工房。",
    "無数の、秒針の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "古い時計修理工房。預かり品を、仕分ける。", duration: 5 },
        { type: "objective", text: "壁の時計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kabe", label: "壁の時計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kabe" }, volume: 0.6 },
        { type: "subtitle", text: "預かり帳の最後。「預かり品　あなたの命の時計。未修理」。日付は、先月。", duration: 5 },
        { type: "objective", text: "作業台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sagyoudai", label: "作業台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "sagyoudai" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計の全てが、同じ時刻。針の影が、人の指の形。", duration: 5 },
        { type: "objective", text: "預かり帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "azukari", label: "預かり帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "azukari" }, volume: 0.6 },
        { type: "subtitle", text: "作業台の分解された時計。歯車の隙間に、爪。人の、爪。", duration: 5 },
        { type: "objective", text: "鳩時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hato", label: "鳩時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hato" }, volume: 0.6 },
        { type: "subtitle", text: "鳩時計の扉が、少し開いた。中から、囁き。「あと、ひとつ」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全ての時計の針が、一瞬、止まる。それから、逆に、回り出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shokunin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "作業台の奥に、職人。拡大鏡を、つけたまま、一つの時計の、針を、ずっと、押さえつけている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shokunin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shokunin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shokunin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての時計が、同時に、午前三時十三分を、打つ。鳩時計の扉が開き、人の目をした鳥が、叫ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shokunin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shokunin2", visible: false },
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
        { type: "lights", group: "tki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "逆回りの針の音が、一斉に、速くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shokunin2", visible: true },
        { type: "move", target: "shokunin2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shokunin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokunin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shokunin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "時計修理工房の鳩時計",
          text: "「お預かりしていた、時計です」\n翌朝、工房の棚に、新しい預かり品。名札は、あなたの名前。時計の針は、午前三時十三分で、止まっていた。",
        },
      ],
    })),
  ],
};
