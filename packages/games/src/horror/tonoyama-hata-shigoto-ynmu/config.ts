import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「畑の案山子」の演出データ。
 * interact 連鎖、zone 発火、人影 kakashi2 / kakashi3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonoyama-hata-shigoto-ynmu",
  title: "畑の案山子",
  intro: [
    "夜の畑。",
    "遠くで、烏の声。",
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
        { type: "subtitle", text: "夜の畑。収穫の見回りをする。", duration: 5 },
        { type: "objective", text: "案山子を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kakashi", label: "案山子を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kakashi" }, volume: 0.6 },
        { type: "subtitle", text: "案山子の向きが、変わっている。顔が、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "収穫かごを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kago2", label: "収穫かごを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "収穫かごの野菜が、全て、腐っている。根に、人の髪が、絡む。", duration: 5 },
        { type: "objective", text: "農具小屋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koya", label: "農具小屋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "koya" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の底から、水音。何かを、引き上げる、縄の音。", duration: 5 },
        { type: "objective", text: "井戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ido", label: "井戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "ido" }, volume: 0.6 },
        { type: "subtitle", text: "農具小屋の戸が、ひとりでに、開く。鎌が、一本、足りない。", duration: 5 },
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
        { type: "subtitle", text: "畑の奥で、案山子が、かさり、と、藁を鳴らした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakashi2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の前に、背丈の高い、案山子。さっきまで、畑の真ん中にいた。笠を、深く、かぶっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakashi2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakashi2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakashi3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての案山子が、地面から、一斉に、引き抜かれる。笠の下の藁が、顔の形に、盛り上がり、突進する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakashi3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakashi3", visible: false },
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
        { type: "lights", group: "hk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畑の畦道が、藁で、塞がる。案山子たちが、輪になって、あなたを、囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakashi3", visible: true },
        { type: "move", target: "kakashi3", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakashi3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakashi3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakashi3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "畑の案山子",
          text: "「収穫、じゃ」\n翌朝、畑の案山子が、一体、増えていた。あなたの服を、着ていた。",
        },
      ],
    })),
  ],
};
