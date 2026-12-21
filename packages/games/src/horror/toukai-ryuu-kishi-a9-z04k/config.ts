import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯籠流しの川岸」の演出データ。
 * interact 連鎖、zone 発火、人影 tr-hito / tr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "toukai-ryuu-kishi-a9-z04k",
  title: "灯籠流しの川岸",
  intro: [
    "夜の川岸。",
    "遠くで、鉦の、音。",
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
        { type: "subtitle", text: "盆の夜。亡き祖父のために、灯籠を流す。", duration: 5 },
        { type: "objective", text: "灯籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "toro", label: "灯籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "toro" }, volume: 0.6 },
        { type: "subtitle", text: "戻った灯籠の名前が、全て、あなたの字で、書かれている。", duration: 5 },
        { type: "objective", text: "受付テントを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tento", label: "受付テントを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tento" }, volume: 0.6 },
        { type: "subtitle", text: "受付テントの名簿に、今夜の、参加者。一人、多い。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の炎が、川の方へ、一斉に、傾く。", duration: 5 },
        { type: "objective", text: "供物台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kumotsu", label: "供物台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kumotsu" }, volume: 0.6 },
        { type: "subtitle", text: "供物台の果物が、水に、濡れている。", duration: 5 },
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
        { type: "subtitle", text: "流した灯籠が、川の流れに、逆らって、戻ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "川の中ほど、白い着物の人影。灯籠を、胸に抱いて、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "川面を、白い人影が、滑るように走る。灯籠の炎が、一斉に、青くなる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tr-hito2", visible: false },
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
        { type: "lights", group: "tr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "会場の灯りが、順に、落ちる。川の灯籠が、岸へ、一斉に、向かう。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tr-hito2", visible: true },
        { type: "move", target: "tr-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯籠流しの川岸",
          text: "「流した灯籠が、戻りました」\n翌朝、岸に、灯籠が、ひとつ。名前の欄は、あなた。炎が、まだ、揺れている。",
        },
      ],
    })),
  ],
};
