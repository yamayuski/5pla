import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「酒蔵の櫂入れ」の演出データ。
 * interact 連鎖、zone 発火、人影 toji / toji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakaya-kura-hikari-olry",
  title: "酒蔵の櫂入れ",
  intro: [
    "夜の酒蔵。",
    "もろみの発酵する音。",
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
        { type: "subtitle", text: "夜の酒蔵。もろみの櫂入れを、する。", duration: 5 },
        { type: "objective", text: "仕込み桶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oke2", label: "仕込み桶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "oke2" }, volume: 0.6 },
        { type: "subtitle", text: "桶の泡が、人の顔の形。櫂を入れると、笑った。", duration: 5 },
        { type: "objective", text: "櫂を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kai2", label: "櫂を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kai2" }, volume: 0.6 },
        { type: "subtitle", text: "櫂が、重い。底に、何かが、引っかかっている。引き上げたのは、髪の毛。", duration: 5 },
        { type: "objective", text: "麹室の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kojimuro", label: "麹室の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kojimuro" }, volume: 0.6 },
        { type: "subtitle", text: "麹室の扉の隙間から、熱気。扉の向こうで、鼻歌が、近づく。", duration: 5 },
        { type: "objective", text: "酒樽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "taru", label: "酒樽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "taru" }, volume: 0.6 },
        { type: "subtitle", text: "酒樽を叩くと、中身が、詰まっている音。叩き返す音が、した。", duration: 5 },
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
        { type: "subtitle", text: "桶の泡が、ぷくり、と弾けた。誰かが、息を吹いたような、音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "toji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "麹室の前に、白い作業着の杜氏。頭巾の下に、顔がなく、湯気だけが、立ち上っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "toji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "toji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "toji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "桶のもろみが、噴き上がる。杜氏の影が、泡の中から、立ち上がり、掴みかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "toji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "toji2", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "酒蔵の蔵戸が、重く、閉まる。もろみの香りが、むせるほど、濃くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "toji2", visible: true },
        { type: "move", target: "toji2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "toji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "toji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "toji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "酒蔵の櫂入れ",
          text: "「いい酒に、なる」\n翌朝、新酒の仕込み水から、あなたの髪の毛が、一本、見つかった。",
        },
      ],
    })),
  ],
};
