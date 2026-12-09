import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「砂場の穴」の演出データ。
 * 穴 hole-1〜3 を見る look 連鎖、人影 child / mother、門 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sunaba-r6gc",
  title: "砂場の穴",
  intro: [
    "団地の小さな公園。街灯だけが点いている。",
    "砂場に、誰かが穴を掘った跡がある。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "団地の公園。砂場に、小さな穴が三つ開いている。", duration: 5 },
        { type: "objective", text: "穴を覗く" },
      ],
    },
    {
      id: "h1",
      when: { type: "look", target: "hole-1", maxAngleDeg: 25, maxDistance: 5 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "穴の底は、真っ暗だ。ここまで深くなかったはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "h2",
      when: { type: "look", target: "hole-2", maxAngleDeg: 25, maxDistance: 5 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hole-2" }, volume: 0.5 },
        { type: "subtitle", text: "穴の中から、砂をかく音。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "child",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "滑り台の陰で、子どもが砂を掘っている。背中を向けたまま。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "child-gone",
      when: { type: "lookAway", target: "child", minAngleDeg: 70 },
      requires: ["child"],
      actions: [
        { type: "visible", target: "child", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り向くと、穴がもう一つ増えている。", duration: 5 },
      ],
    },
    {
      id: "h3",
      when: { type: "look", target: "hole-3", maxAngleDeg: 25, maxDistance: 5 },
      requires: ["h2"],
      actions: [
        { type: "subtitle", text: "穴の縁に、小さな手の跡。内側から、外へ。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "park", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "「ここ、掘ってもいい？」耳元で、声がした。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "park", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mother", visible: true },
        { type: "move", target: "mother", to: [0, 0, 8.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mother", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mother" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mother" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "砂場の穴",
          text: "「うちの子、見ませんでしたか」\n翌朝、砂場の穴は全部埋まっていた。\nただ、砂の下から小さな上着が一枚、のぞいていた。",
        },
      ],
    })),
  ],
};
