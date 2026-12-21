import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「碁会所の最後の一手」の演出データ。
 * interact 連鎖、zone 発火、人影 goban-hito / goban-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gokaisho-ichiban-ociz",
  title: "碁会所の最後の一手",
  intro: [
    "閉店後の碁会所。",
    "石音が、遠くで、鳴る。",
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
        { type: "subtitle", text: "閉店後の碁会所。盤上の対局を見届ける。", duration: 5 },
        { type: "objective", text: "碁盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "goban", label: "碁盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "goban" }, volume: 0.6 },
        { type: "subtitle", text: "盤の石が、増えている。置いた覚えのない、あなたの側の、白石。", duration: 5 },
        { type: "objective", text: "碁笥を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "goke", label: "碁笥を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "goke" }, volume: 0.6 },
        { type: "subtitle", text: "碁笥の蓋が、ずれている。中の石が、数を、数えるように、鳴る。", duration: 5 },
        { type: "objective", text: "対局時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei", label: "対局時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "対局時計の針が、逆に回る。持ち時間が、あなたの分だけ、減っていく。", duration: 5 },
        { type: "objective", text: "棋譜を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kifu", label: "棋譜を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kifu" }, volume: 0.6 },
        { type: "subtitle", text: "棋譜の最後の行に、まだ打たれていない、あなたの手が、書いてある。", duration: 5 },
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
        { type: "subtitle", text: "黒石が、ぱち、と、一つ、勝手に置かれた。次は、白の番。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "goban-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "盤の向こうの座布団に、いつの間にか、対局相手が座っている。背中だけで、顔が、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "goban-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "goban-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "goban-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "碁石が、すべて、天井へ浮く。座布団の上の人影が、ゆっくり、こちらへ、顔を上げる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "goban-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "goban-hito2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "障子が、すべて、閉まる。盤の石音が、すぐ背後で、ぱち、ぱち、と、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "goban-hito2", visible: true },
        { type: "move", target: "goban-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "goban-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "goban-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "goban-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "碁会所の最後の一手",
          text: "「負けました、と、言って」\n翌朝、盤上には、白石で囲まれた黒石が、一つ。それは、あなたの席の位置に、置いてあった。",
        },
      ],
    })),
  ],
};
