import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「時計台の十三打」の演出データ。
 * 振り子 pendulum / 鐘の綱 rope の interact、鐘の音 bell、人影 keeper / step、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tokeidai-f3o0",
  title: "時計台の十三打",
  intro: [
    "町の時計台の機械室。歯車の音が響く。",
    "深夜零時の鐘のあと、振り子を止める当番。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.4 },
        { type: "subtitle", text: "町の時計台の機械室。深夜零時の鐘のあと、振り子を止める当番。", duration: 5 },
        { type: "objective", text: "振り子を調べる" },
      ],
    },
    {
      id: "pend",
      when: { type: "interact", target: "pendulum", label: "振り子を止める", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pendulum" }, volume: 0.7 },
        { type: "subtitle", text: "止まらない。重りが、一定のはずのリズムを、ゆっくりずらしていく。", duration: 5 },
        { type: "objective", text: "鐘の綱を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "b12",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 1.0 },
        { type: "subtitle", text: "ゴーン。……十二打で、終わるはずの鐘。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "b13",
      when: { type: "time", at: 72 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 1.0 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "十三。十四。鐘が、終わらない。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "keeper", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "歯車の陰に、時計守の人影。手に、針の形の金具。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "keeper", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "keeper", visible: false },
        { type: "sound", sound: "rattle", at: { node: "gear" }, volume: 0.8 },
      ],
    },
    {
      id: "rope",
      when: { type: "interact", target: "rope", label: "鐘の綱を引く", maxDistance: 3 },
      requires: ["pend"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "rope" }, volume: 1.0 },
        { type: "subtitle", text: "綱は軽い。先に、鐘が、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "st",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "step", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "階段口から、足音。……一歩、二歩、三歩。十四まで、数えた。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
      ],
    },
    {
      id: "st-gone",
      when: { type: "lookAway", target: "step", minAngleDeg: 70 },
      requires: ["st"],
      actions: [
        { type: "visible", target: "step", visible: false },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "lights", group: "tower", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "歯車が、止まった。時間が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tower", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "step", visible: true },
        { type: "move", target: "step", to: [0, 0, 5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "step", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "step" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "step" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "時計台の十三打",
          text: "「十三時です」\n翌朝、町の時計台は、十二時五十九分で止まっていた。\n機械室の記録の最後の行に、あなたの名前と「十三時」が書かれていた。",
        },
      ],
    })),
  ],
};
