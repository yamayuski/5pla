import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「洞窟の舟乗り場」の演出データ。
 * interact 連鎖、zone 発火、人影 sendo / sendo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dokutsu-funanori-xh84",
  title: "洞窟の舟乗り場",
  intro: [
    "夜の洞窟。",
    "水の滴る音が、反響する。",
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
        { type: "subtitle", text: "閉場後の洞窟。遊覧船の乗り場を、点検する。", duration: 5 },
        { type: "objective", text: "小舟を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kobune", label: "小舟を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kobune" }, volume: 0.6 },
        { type: "subtitle", text: "小舟が、一艘、足りない。桟橋の縄が、濡れたまま、ほどかれている。", duration: 5 },
        { type: "objective", text: "桟橋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sanbashi", label: "桟橋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sanbashi" }, volume: 0.6 },
        { type: "subtitle", text: "洞窟の奥の闇から、舟が戻る。船頭は、いない。座席が、濡れて、人の形に、凹む。", duration: 5 },
        { type: "objective", text: "鍾乳石を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shonyu", label: "鍾乳石を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "shonyu" }, volume: 0.6 },
        { type: "subtitle", text: "鍾乳石から、水が、滴り落ちる。リズムが、心臓の鼓動に、揃う。", duration: 5 },
        { type: "objective", text: "係留杭を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kuiy", label: "係留杭を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kuiy" }, volume: 0.6 },
        { type: "subtitle", text: "係留杭の縄が、ぴんと張る。水の下から、引かれている。", duration: 5 },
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
        { type: "subtitle", text: "洞窟の奥から、櫂の水を切る音。ゆっくり、戻ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sendo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小舟の上に、笠の船頭。櫂を、音もなく漕ぎ、岸に着く。顔のあたりに、洞窟の闇が、溜まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sendo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sendo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sendo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洞窟の水面から、全ての小舟が、一斉に浮かび上がる。乗っていた人影が、全員、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sendo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sendo2", visible: false },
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
        { type: "lights", group: "df", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "洞窟の水位が、上がる。桟橋が沈み、出口への道が、水に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "df", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sendo2", visible: true },
        { type: "move", target: "sendo2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sendo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sendo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sendo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "洞窟の舟乗り場",
          text: "「お客さん、終点です」\n翌朝、最後の小舟に、あなたの靴が、揃えて、置かれていた。櫂は、まだ、濡れていた。",
        },
      ],
    })),
  ],
};
