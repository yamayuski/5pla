import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蓮池の観察小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 hasu-onna / hasu-onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hasuike-kansatsu-kx0h",
  title: "蓮池の観察小屋",
  intro: [
    "夜の蓮池。",
    "水の、むっとする匂い。",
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
        { type: "subtitle", text: "夜の蓮池。観察小屋で、開花を、記録する。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sougan", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "ノートの記録。「開花　二十一輪」。数えた蓮は、二十輪。", duration: 5 },
        { type: "objective", text: "観察ノートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "note2", label: "観察ノートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "note2" }, volume: 0.6 },
        { type: "subtitle", text: "池の窓に、手形が、内側から。曇りの中、指の本数が、多い。", duration: 5 },
        { type: "objective", text: "池の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado", label: "池の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "蓮の写真の、一輪の中心に、人の目が、写り込んでいる。", duration: 5 },
        { type: "objective", text: "蓮の写真を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hasu", label: "蓮の写真を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hasu" }, volume: 0.6 },
        { type: "subtitle", text: "池の水面が、ごぽり、と、泡立つ。底から、何かが、浮かぶ。", duration: 5 },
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
        { type: "subtitle", text: "双眼鏡を覗く。蓮の蕾の一つが、こちらを、向いていた。蕾に、顔が、ある。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hasu-onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、蓮の葉の上に、白い着物の人影が、立っている。足元の水面には、波が、立たない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hasu-onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hasu-onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hasu-onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外の蓮が、一斉に、開く。花の中心に、無数の、青白い顔。口が、開いていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hasu-onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hasu-onna2", visible: false },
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
        { type: "lights", group: "hs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、蓮の茎に、絡みつかれ、開かない。窓の外の蓮が、一斉に、こちらへ、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hasu-onna2", visible: true },
        { type: "move", target: "hasu-onna2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hasu-onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hasu-onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hasu-onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蓮池の観察小屋",
          text: "「みごろ、です」\n翌朝、蓮池の一輪の花の中心に、あなたの、観察ノートが、浮かんでいた。",
        },
      ],
    })),
  ],
};
