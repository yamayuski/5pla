import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「寄席の下座」の演出データ。
 * interact 連鎖、zone 発火、人影 rakugoka / rakugoka2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoseki-fumikiri-geta-dtzs",
  title: "寄席の下座",
  intro: [
    "閉場後の寄席。",
    "遠くで、笑い声。",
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
        { type: "subtitle", text: "閉場後の寄席。高座を、片づける。", duration: 5 },
        { type: "objective", text: "高座を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koza", label: "高座を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "koza" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、温かい。さっきまで、誰かが、座っていた。噺の途中で。", duration: 5 },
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
        { type: "sound", sound: "rattle", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "めくりの演目が、書き換わる。「ほんとうに　あった　こわい話」。", duration: 5 },
        { type: "objective", text: "めくりを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mekuri", label: "めくりを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mekuri" }, volume: 0.6 },
        { type: "subtitle", text: "太鼓が、ひとりでに、鳴る。出囃子の、拍子で。", duration: 5 },
        { type: "objective", text: "太鼓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "taiko", label: "太鼓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "taiko" }, volume: 0.6 },
        { type: "subtitle", text: "客席の暗がりに、笑い声が、増える。あなたの動きを、見て、笑っている。", duration: 5 },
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
        { type: "subtitle", text: "客席から、一人分の、拍手。続いて、笑い声が、一つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rakugoka", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "高座に、紋付の噺家。扇子を、握り、無言で、笑いを、待っている。目も、口も、なく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rakugoka", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rakugoka", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rakugoka2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "客席の全ての座布団が、一斉に、跳ね上がる。噺家が、オチ、と、叫び、顔から、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rakugoka2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rakugoka2", visible: false },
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
        { type: "lights", group: "ys", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客席の扉が、閉まる。笑い声が、全員、同時に、止む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ys", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rakugoka2", visible: true },
        { type: "move", target: "rakugoka2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rakugoka2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakugoka2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rakugoka2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "寄席の下座",
          text: "「おあとが、よろしいようで」\n翌朝、高座の座布団に、あなたの名前の、めくりが、立てられていた。",
        },
      ],
    })),
  ],
};
