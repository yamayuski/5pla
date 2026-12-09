import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「足湯の順番」の演出データ。
 * 照明 group onsen、靴 shoe-1〜4、人影 p1〜p3、湯 bath。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ashiyu-0kc3",
  title: "足湯の順番",
  intro: [
    "閉店後の温泉街の足湯。湯の栓を抜くのが、あなたの仕事だ。",
    "湯気が濃く、先がよく見えない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 9] },
  fog: { color: [0.08, 0.08, 0.08], density: 0.04 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "fog", density: 0.04, duration: 2 },
        { type: "subtitle", text: "閉店後の足湯。まだ、湯が張られたままだ。", duration: 5 },
        { type: "objective", text: "湯を抜く栓を探して、奥へ進む" },
      ],
    },
    {
      id: "r",
      when: { type: "interact", target: "rule", label: "注意書きを読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『お一人様ずつ』。ベンチの足元には、靴が一足、揃えて置かれている。", duration: 5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 45 },
      actions: [
        { type: "visible", target: "p1", visible: true },
        { type: "visible", target: "shoe-2", visible: true },
        { type: "sound", sound: "drip", at: { node: "bath" }, volume: 0.4 },
        { type: "subtitle", text: "ベンチに、人が座っている。湯気で、顔が見えない。足元には、靴が二足になった。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "p1", minAngleDeg: 65 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "見直すと、ベンチは濡れているだけ。靴は、揃ったまま。", duration: 4 },
      ],
    },
    {
      id: "p2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "visible", target: "shoe-3", visible: true },
        { type: "sound", sound: "breath", at: { node: "bath" }, volume: 0.5 },
        { type: "fog", density: 0.07, duration: 4 },
        { type: "subtitle", text: "ベンチに三人。湯の中で、足首だけが並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "p2", minAngleDeg: 65 },
      requires: ["p2"],
      actions: [
        { type: "move", target: "p2", to: [0, 0.45, 5], duration: 4 },
        { type: "move", target: "p3", to: [0, 0.45, 8], duration: 4 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "light",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "onsen", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "湯気の中で、照明が消えた。水面を叩く、小さな音。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "light-on",
      when: { type: "after", trigger: "light", delay: 4 },
      actions: [
        { type: "lights", group: "onsen", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shoe-4", visible: true },
        { type: "subtitle", text: "靴が、四足。全員、出口の方を向いて、揃えられている。出口の戸は、閉まっている。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "出口まで進む" },
      ],
    },
    {
      id: "exit",
      when: { type: "interact", target: "exit", label: "出口の戸を押す", maxDistance: 3 },
      requires: ["light-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "slam", at: { node: "exit" }, volume: 0.9 },
        { type: "visible", target: "p1", visible: true },
        { type: "visible", target: "p2", visible: true },
        { type: "visible", target: "p3", visible: true },
        { type: "move", target: "p3", to: [0, 0.45, 16], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "戸は、外側から押さえられている。湯の中から、手首を掴まれた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "light-on", delay: 34 },
      unless: ["exit", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "p3", visible: true },
        { type: "move", target: "p3", to: [0, 0.45, 16], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "p3", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["exit", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "p3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "足湯の順番",
          text: "翌朝、足湯の湯船の底には、靴の数と同じだけ、小さな足跡が刻まれていた。\n従業員が数えると、足跡は、毎朝、一つずつ、増えている。",
        },
      ],
    })),
  ],
};
