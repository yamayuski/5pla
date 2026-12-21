import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「交通量調査の時給」の演出データ。
 * 調査机 stand の interact 連鎖（カウンター）、人影 walker-a / walker-b、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kotsuryo-chosa-s75y",
  title: "交通量調査の時給",
  intro: [
    "高架下の交差点。",
    "通る車の音が、頭上で、遠く響いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜の交通量調査。高架下の交差点で、通る車と人を、ここで数える。", duration: 5 },
        { type: "objective", text: "集計を始める" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "stand", label: "カウンターを押す", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "stand" }, volume: 0.5 },
        { type: "subtitle", text: "カチ。車の欄が、二つ増えた。……車は、一台も通っていない。", duration: 5 },
        { type: "objective", text: "数え続ける" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "k2",
      when: { type: "interact", target: "stand", label: "もう一度、数える", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "頭上の高架を、重い車が、続けて、通った。数字は、車の分ではなく、人の欄が増えた。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "walker-a", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "路肩を、人が歩いている。足音は、ない。数えるべきか、迷う。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "walker-a", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "walker-a", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "k3",
      when: { type: "interact", target: "stand", label: "集計を確認する", maxDistance: 3 },
      requires: ["k2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stand" }, volume: 0.6 },
        { type: "subtitle", text: "人の欄は「1」。数えた覚えはない。続けて、「2」。……カウンターが、勝手に進んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 138 },
      actions: [
        { type: "visible", target: "walker-b", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "橋脚の陰に、立ったまま動かない人。数えるたびに、一歩、近い。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "walker-b", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "walker-b", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "viaduct", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "街灯が、全部、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "viaduct", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "walker-b", visible: true },
        { type: "move", target: "walker-b", to: [0, 0, 6], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "walker-b", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "walker-b" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "walker-b" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "交通量調査の時給",
          text: "「三人目」\n翌朝の集計表には、人の欄に、あなたの人数が「1」と記入されていた。日時は、昨夜の、いま。",
        },
      ],
    })),
  ],
};
