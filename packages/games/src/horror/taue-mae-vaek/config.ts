import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「田植え前の水田見回り」の演出データ。
 * interact 連鎖、zone 発火、人影 taue-hito / taue-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taue-mae-vaek",
  title: "田植え前の水田見回り",
  intro: [
    "田植え前夜の水田。",
    "蛙の声が、ぴたりと、止む。",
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
        { type: "subtitle", text: "田植え前夜。田んぼの水位を、見回る。", duration: 5 },
        { type: "objective", text: "トラクターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tractor", label: "トラクターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tractor" }, volume: 0.6 },
        { type: "subtitle", text: "長靴の中に、泥と水。履いてもいないのに、片方だけ、ぐっしょりと、濡れている。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "水門の水位が、勝手に、上がる。田んぼの水面が、小屋の窓に、迫る。", duration: 5 },
        { type: "objective", text: "水門を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "suimon", label: "水門を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "suimon" }, volume: 0.6 },
        { type: "subtitle", text: "農具の棚の鎌に、泥の手形。握り手に、爪が、食い込んでいる。", duration: 5 },
        { type: "objective", text: "農具の棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "noguu", label: "農具の棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "noguu" }, volume: 0.6 },
        { type: "subtitle", text: "トラクターのエンジンが、ひとりでに、かかる。ヘッドライトが、田んぼを、照らす。", duration: 5 },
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
        { type: "subtitle", text: "水面に、月が、映っている。その月が、ゆっくり、瞬きした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "taue-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の水田、腰まで浸かって、苗を、植える動作を、繰り返す人影。植えているのは、苗では、なく、髪の毛。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "taue-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "taue-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "taue-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水田の水が、一斉に、盛り上がる。泥の中から、無数の、泥まみれの人影が、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "taue-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "taue-hito2", visible: false },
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
        { type: "lights", group: "tm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、泥水で、押さえられる。窓の外、一面の水田に、無数の頭が、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "taue-hito2", visible: true },
        { type: "move", target: "taue-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "taue-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taue-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "taue-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "田植え前の水田見回り",
          text: "「うえて」\n翌朝、水田の中央に、あなたの足跡が、まっすぐ、続いていた。その先で、途切れていた。",
        },
      ],
    })),
  ],
};
