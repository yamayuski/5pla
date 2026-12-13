import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「麦わら帽子の畑」の演出データ。
 * interact 連鎖、zone 発火、人影 mugi-hito / mugi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mugiwara-batake-y8dm-dlf6",
  title: "麦わら帽子の畑",
  intro: [
    "夕暮れの麦畑。",
    "穂の擦れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夕暮れの麦畑。帽子を、かぶせ直す。", duration: 5 },
        { type: "objective", text: "案山子を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kakashi", label: "案山子を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kakashi" }, volume: 0.6 },
        { type: "subtitle", text: "案山子の帽子が、すでに、かぶっている。別の帽子が、足元に、落ちている。", duration: 5 },
        { type: "objective", text: "麦束を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mugitaba", label: "麦束を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mugitaba" }, volume: 0.6 },
        { type: "subtitle", text: "麦束の間に、小さな、素足。動かない。そっと、引っ込められた。", duration: 5 },
        { type: "objective", text: "鎌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kama", label: "鎌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "鎌の刃に、赤い、麦わらの色。刃先は、濡れている。", duration: 5 },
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
        { type: "sound", sound: "breath", at: { node: "ido" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の水面に、麦わら帽子の影が、いくつも、浮かんでいる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蝉の声が、ぴたり、と、止む。風も、ない。麦の穂だけが、揺れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mugi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "麦の穂の間に、麦わら帽子だけが、ゆらゆら動いている。帽子の下には、首が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mugi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mugi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mugi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "麦の穂が、割れる。帽子の下から、黒く焼けた、顔が、ぬっと、突き出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mugi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mugi-hito2", visible: false },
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
        { type: "lights", group: "mw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "納屋の戸が、麦の穂で、埋まる。畑の中から、帽子の群れが、ゆっくり、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mugi-hito2", visible: true },
        { type: "move", target: "mugi-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mugi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mugi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mugi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "麦わら帽子の畑",
          text: "「いっしょに、かぶろう」\n翌朝、案山子の帽子は、一つ増え、足元に、あなたの靴が、そろえて置いてあった。",
        },
      ],
    })),
  ],
};
