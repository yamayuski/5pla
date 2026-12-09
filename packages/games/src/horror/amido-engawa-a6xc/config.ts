import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「網戸の向こう」の演出データ。
 * 網戸 screen の look とノック音、蚊取り線香 coil、人影 shadow / inside、風鈴 chime-bell、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "amido-engawa-a6xc",
  title: "網戸の向こう",
  intro: [
    "お盆の田舎の縁側。蒸し暑くて眠れない夜。",
    "蚊取り線香をつけて、網戸を閉める。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.012 },
  ambient: { intensity: 0.18, color: [1, 0.9, 0.7] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "蒸し暑い夜。縁側の網戸を閉めて、蚊取り線香をつける。", duration: 5 },
        { type: "objective", text: "蚊取り線香をつける" },
      ],
    },
    {
      id: "coil",
      when: { type: "interact", target: "coil", label: "蚊取り線香をつける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "coil" }, volume: 0.5 },
        { type: "subtitle", text: "煙が立つ。網戸の外の闇が、少し濃くなった気がする。", duration: 5 },
        { type: "objective", text: "網戸を確認する" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "screen",
      when: { type: "look", target: "screen", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["coil"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "screen" }, volume: 0.6 },
        { type: "subtitle", text: "コツ、コツ。虫が網に当たる音。……三回。", duration: 5 },
        { type: "visible", target: "shadow", visible: true },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "sh-gone",
      when: { type: "lookAway", target: "shadow", minAngleDeg: 70 },
      requires: ["screen"],
      actions: [
        { type: "move", target: "shadow", to: [0, 0, 10.2], duration: 0.5 },
        { type: "sound", sound: "knock", at: { node: "screen" }, volume: 0.7 },
        { type: "subtitle", text: "振り向くと、庭の影がさっきより近い。ノックは四回。", duration: 5 },
      ],
    },
    {
      id: "bell",
      when: { type: "time", at: 120 },
      actions: [
        { type: "sound", sound: "bell", at: { node: "chime-bell" }, volume: 0.8 },
        { type: "subtitle", text: "風鈴が鳴った。風は、ない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "sh2",
      when: { type: "time", at: 140 },
      requires: ["screen"],
      actions: [
        { type: "move", target: "shadow", to: [0, 0, 9.6], duration: 1 },
        { type: "sound", sound: "knock", at: { node: "screen" }, volume: 0.9 },
        { type: "subtitle", text: "コツ、コツ、コツ、コツ、コツ。網戸が、内側へたわんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "veranda", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "網戸の留め金が、外から、ゆっくり外れた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "veranda", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "inside", visible: true },
        { type: "move", target: "inside", to: [0, 0, 4], duration: 5 },
        { type: "face", target: "inside" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "inside", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "inside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "網戸の向こう",
          text: "「ずっと、入れてほしかったの」\n翌朝、縁側の網戸は内側から閉められ、外側に手形が一つだけ残っていた。\n蚊取り線香は、まだ燃えていた。",
        },
      ],
    })),
  ],
};
