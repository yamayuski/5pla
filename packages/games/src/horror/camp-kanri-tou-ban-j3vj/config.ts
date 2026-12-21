import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「キャンプ場管理棟の夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 camp-hito / camp-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "camp-kanri-tou-ban-j3vj",
  title: "キャンプ場管理棟の夜番",
  intro: [
    "閉場後の管理棟。",
    "虫の声。",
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
        { type: "subtitle", text: "閉場後の管理棟。名簿を、締める。", duration: 5 },
        { type: "objective", text: "利用者名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "利用者名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "七番サイトの鍵だけが、鍵箱から、なくなっている。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagibako", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンが、勝手に、点く。外の灯りと、同期している。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "サイト図の七番に、テントの印。さっきまで、空き地。", duration: 5 },
        { type: "objective", text: "サイト図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "site", label: "サイト図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "site" }, volume: 0.6 },
        { type: "subtitle", text: "テントの中から、寝袋の、ジッパーを、閉める音。", duration: 5 },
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
        { type: "subtitle", text: "名簿の最後の行が、滲んだ。「七番サイト　一名　あなた」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "camp-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の第七サイトに、テントの灯りと、ランタンを持つ、人影。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "camp-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "camp-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "camp-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "テントの布が、窓一面に、貼り付く。内側から、無数の影が、布を、押し破る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "camp-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "camp-hito2", visible: false },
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
        { type: "lights", group: "ck", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "管理棟の灯りが、落ちる。戸の外で、ペグを、打つ音。窓の外に、テントが、ぎっしり、立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ck", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "camp-hito2", visible: true },
        { type: "move", target: "camp-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "camp-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "camp-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "camp-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "キャンプ場管理棟の夜番",
          text: "「ご予約の、あなたです」\n翌朝、七番サイトに、張りたての、テント。寝袋の中の名札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
