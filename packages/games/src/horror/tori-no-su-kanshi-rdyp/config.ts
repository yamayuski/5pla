import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「電柱の鳥の巣」の演出データ。
 * interact 連鎖、zone 発火、人影 karasu / karasu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tori-no-su-kanshi-rdyp",
  title: "電柱の鳥の巣",
  intro: [
    "夜の住宅街。",
    "遠くで、烏の鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の住宅街。電柱の足元で、点検する。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "denchu", label: "電柱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "denchu" }, volume: 0.6 },
        { type: "subtitle", text: "電柱を見上げる。巣の中に、白い、歯が、びっしり。", duration: 5 },
        { type: "objective", text: "落ちた巣を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "su", label: "落ちた巣を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "su" }, volume: 0.6 },
        { type: "subtitle", text: "落ちた巣に、髪の毛が、編み込まれている。まだ、温かい。", duration: 5 },
        { type: "objective", text: "脚立を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyatatsu", label: "脚立を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyatatsu" }, volume: 0.6 },
        { type: "subtitle", text: "脚立が、勝手に、立つ。誰かが、上へ、登ろうと、している。", duration: 5 },
        { type: "objective", text: "ブロック塀を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hei", label: "ブロック塀を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "hei" }, volume: 0.6 },
        { type: "subtitle", text: "塀の上の影が、一つ、増えた。全て、あなたを、見下ろしている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "電線から、羽音。ただし、鳥の影は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "karasu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "塀の上に、烏の羽の、人影。首を、ありえない角度に、傾け、巣を、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "karasu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "karasu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "karasu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "電線に止まった無数の影が、一斉に、羽ばたく。巣の主が、嘴を開いて、急降下してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "karasu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "karasu2", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "路地の街灯が、一本ずつ、消える。出口の角に、巨大な、翼の影。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "karasu2", visible: true },
        { type: "move", target: "karasu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "karasu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "karasu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "karasu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "電柱の鳥の巣",
          text: "「ひなが、かえった」\n翌朝、電柱の巣に、あなたの名札が、織り込まれていた。",
        },
      ],
    })),
  ],
};
