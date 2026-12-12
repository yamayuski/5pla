import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「溜池の夜釣り」の演出データ。
 * interact 連鎖、zone 発火、人影 ukabu-atama / ukabu-atama2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tame-ike-yuurei-gn32",
  title: "溜池の夜釣り",
  intro: [
    "夜の溜池。",
    "水面に、波紋が、広がる。",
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
        { type: "subtitle", text: "夜の溜池。釣り糸を、垂らす。", duration: 5 },
        { type: "objective", text: "釣り竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsurizao", label: "釣り竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tsurizao" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーの魚。目が、全て、人の目。まばたきの、タイミングが、揃っている。", duration: 5 },
        { type: "objective", text: "クーラーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cooler", label: "クーラーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの光が、水面に映らない。代わりに、水面に、無数の顔が、映る。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "lantern2", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "lantern2" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠の中に、釣った覚えのない、片方の靴。まだ、濡れている。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "竿が、ひとりでに、しなる。水中へ、強く、引かれている。", duration: 5 },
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
        { type: "subtitle", text: "浮きが、ぐっと、沈む。引きの重さは、魚にしては、あまりに、重い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ukabu-atama", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の水面に、頭だけ、浮かんでいる人影。髪が、水面に、広がって、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ukabu-atama", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ukabu-atama", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ukabu-atama2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水面が、一斉に、ざばりと、割れる。無数の頭と腕が、這い上がり、小屋の窓を、叩く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ukabu-atama2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ukabu-atama2", visible: false },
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
        { type: "lights", group: "ti", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、水の重みで、開かない。床板の隙間から、水が、湧く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ti", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ukabu-atama2", visible: true },
        { type: "move", target: "ukabu-atama2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ukabu-atama2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ukabu-atama2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ukabu-atama2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "溜池の夜釣り",
          text: "「つれた」\n翌朝、溜池の岸に、釣り竿が、一本、残されていた。針の先に、人の指が、掛かっていた。",
        },
      ],
    })),
  ],
};
