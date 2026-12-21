import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「霊園の管理棟」の演出データ。
 * interact 連鎖、zone 発火、人影 sansha / sansha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuyou-bochi-7y2w",
  title: "霊園の管理棟",
  intro: [
    "閉園後の霊園の管理棟。",
    "遠くで、風に揺れる卒塔婆。",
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
        { type: "subtitle", text: "閉園後の霊園の管理棟。墓石の位置図を、整理する。", duration: 5 },
        { type: "objective", text: "区画図を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kukakuzu", label: "区画図を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kukakuzu" }, volume: 0.6 },
        { type: "subtitle", text: "区画図の区画が、一つ、あなたの名前で、塗られている。申込日は、昨日。", duration: 5 },
        { type: "objective", text: "位置帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ichichou", label: "位置帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ichichou" }, volume: 0.6 },
        { type: "subtitle", text: "位置帳の、使用者欄。全部、同じ筆跡。あなたの、筆跡。", duration: 5 },
        { type: "objective", text: "線香の箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senkou", label: "線香の箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "senkou" }, volume: 0.6 },
        { type: "subtitle", text: "線香の箱が、空。窓の外で、線香の煙が、人の形に、昇る。", duration: 5 },
        { type: "objective", text: "窓の外の墓石を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bosekimado", label: "窓の外の墓石を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bosekimado" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の墓石の、一基だけ、新しい。名前は、読めない。読もうとする、と、動く。", duration: 5 },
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
        { type: "subtitle", text: "線香の煙が、まっすぐ、立つ。風は、ないのに、煙だけが、あなたの方へ、傾く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の墓石の間に、喪服の人影。一基ずつ、手を合わせながら、こちらの窓に、近づいてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sansha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、全て、内側に向かって割れる。墓石が、がたがたと、傾き、中から、無数の手が、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sansha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sansha2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "管理棟の扉を、外から、軽く、ノックする音。三回。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sansha2", visible: true },
        { type: "move", target: "sansha2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sansha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sansha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sansha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "霊園の管理棟",
          text: "「ご遺族の方ですか」\n翌朝、霊園の管理人は、新しい墓石を、一基、見つけた。刻まれていたのは、あなたの名前と、没の日付、今日だった。",
        },
      ],
    })),
  ],
};
