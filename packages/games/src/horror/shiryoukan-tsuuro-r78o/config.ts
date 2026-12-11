import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市役所の宿直と住民票」の演出データ。
 * 交付機 koufuki → hakkenki → yobidashi → shoko の interact 連鎖、zone 発火の呼出音、人影 juumin / juumin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiryoukan-tsuuro-r78o",
  title: "市役所の宿直と住民票",
  intro: [
    "市役所の宿直室。",
    "遠くで、コピー機の音が、続いている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.025 },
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
        { type: "subtitle", text: "市役所の宿直。翌朝の窓口準備を、する。", duration: 5 },
        { type: "objective", text: "交付機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koufuki", label: "交付機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "koufuki" }, volume: 0.6 },
        { type: "subtitle", text: "交付機が吐く住民票。氏名はあなた。住所は、この庁舎の、地下書庫。", duration: 5 },
        { type: "objective", text: "番号札発券機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakkenki", label: "番号札発券機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hakkenki" }, volume: 0.6 },
        { type: "subtitle", text: "発券機の札の番号が、ゼロ。「お待ちの方、一名」。待っているのは、あなたの後ろ。", duration: 5 },
        { type: "objective", text: "呼出モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yobidashi", label: "呼出モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "yobidashi" }, volume: 0.6 },
        { type: "subtitle", text: "モニターが「ゼロ番でお待ちの方」と、あなたを、呼ぶ。声は、書庫の中から。", duration: 5 },
        { type: "objective", text: "書庫の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoko", label: "書庫の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shoko" }, volume: 0.6 },
        { type: "subtitle", text: "書庫の扉の鍵穴から、紙の擦れる音。除籍の欄に、あなたの名前が、増えていく。", duration: 5 },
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
        { type: "subtitle", text: "窓口の呼出音が、鳴り続ける。庁舎中の交付機が、一斉に、動き出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "juumin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の前に、順番待ちの住民。番号札を握りしめたまま、動かない。札の番号は、全員、同じ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "juumin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "juumin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "juumin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書庫の扉の下から、書類が、溢れる。紙の波の中から、あなたの顔が、書かれた人が、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "juumin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "juumin2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書庫の扉が、中から、押される。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "juumin2", visible: true },
        { type: "move", target: "juumin2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "juumin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juumin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juumin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市役所の宿直と住民票",
          text: "「ゼロ番の方、どうぞ」\n翌朝、市民課の除籍簿の最後に、あなたの名前があった。受理印は、前の晩の日付だった。",
        },
      ],
    })),
  ],
};
