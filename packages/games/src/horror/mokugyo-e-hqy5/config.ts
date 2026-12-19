import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写経の宿坊」の演出データ。
 * interact 連鎖、zone 発火、人影 mg-hito / mg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mokugyo-e-hqy5",
  title: "写経の宿坊",
  intro: [
    "夜の山寺の宿坊。",
    "木魚、風の音、遠い鐘。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "山寺の宿坊。夜の写経に、ひとりで、向かう。", duration: 5 },
        { type: "objective", text: "文机を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsukue", label: "文机を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "木魚が、ひとつ、勝手に、鳴る。", duration: 5 },
        { type: "objective", text: "経本を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyohon", label: "経本を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kyohon" }, volume: 0.6 },
        { type: "subtitle", text: "筆の墨が、ひとりでに、紙に、にじむ。", duration: 5 },
        { type: "objective", text: "木魚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mokugyo", label: "木魚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mokugyo" }, volume: 0.6 },
        { type: "subtitle", text: "仏像の目が、こちらへ、向く。", duration: 5 },
        { type: "objective", text: "仏像を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "butsu", label: "仏像を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "butsu" }, volume: 0.6 },
        { type: "subtitle", text: "障子に、僧の影が、通る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "経本の最後の行。自分の字で、まだ、書いていない文字が、墨で、ある。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仏像の前。袈裟の人影が、後ろ向きで、座り、木魚を、あなたの鼓動に、合わせて、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "僧の影が、振り向きざま、顔のない頭で、木魚を打ち壊し、這い寄ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mg-hito2", visible: false },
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
        { type: "lights", group: "mg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の障子が、全て、閉まる。蝋燭の火が、ひとつずつ、細くなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mg-hito2", visible: true },
        { type: "move", target: "mg-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写経の宿坊",
          text: "「写経、満願」\n翌朝、宿坊の経本に、あなたの筆跡で、最後の一行。墨は、まだ、濡れている。",
        },
      ],
    })),
  ],
};
