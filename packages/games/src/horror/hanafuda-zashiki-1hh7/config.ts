import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「花札の座敷」の演出データ。
 * interact 連鎖、zone 発火、人影 hana-onna / hana-onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hanafuda-zashiki-1hh7",
  title: "花札の座敷",
  intro: [
    "古い離れの座敷。",
    "札を切る音が、乾く。",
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
        { type: "subtitle", text: "古い離れの座敷。一人で、花札を、並べる。", duration: 5 },
        { type: "objective", text: "花札の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hanafuda", label: "花札の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hanafuda" }, volume: 0.6 },
        { type: "subtitle", text: "めくった札が、全て、同じ。「坊主」。月の下の、坊主の顔が、あなたに、似ている。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、ひとつ、増えている。誰かが、座った後の、へこみ。", duration: 5 },
        { type: "objective", text: "行灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "andon2", label: "行灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "andon2" }, volume: 0.6 },
        { type: "subtitle", text: "行灯の火が、風もなく、座敷の奥へ、傾く。", duration: 5 },
        { type: "objective", text: "掛け軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛け軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の絵が、変わっている。座敷に、客が、並ぶ絵。", duration: 5 },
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
        { type: "subtitle", text: "札をめくる。柳に、小野道風。絵の人物が、ぱち、と、瞬きした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hana-onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座敷の向かい、座布団に、赤い着物の人影。札を、手に持ち、顔だけが、花札の絵。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hana-onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hana-onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hana-onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "札が、一斉に、舞い上がる。絵の中の人物たちが、全員、畳に、降り立ち、囲んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hana-onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hana-onna2", visible: false },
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
        { type: "lights", group: "hf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "座敷の襖が、すべて、閉まる。座布団に、客の影が、揃って、座る。花札を切る音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hana-onna2", visible: true },
        { type: "move", target: "hana-onna2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hana-onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hana-onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hana-onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "花札の座敷",
          text: "「こいこい」\n翌朝、座敷の畳の上に、札が、十二枚、並べられていた。すべて、あなたの顔。",
        },
      ],
    })),
  ],
};
