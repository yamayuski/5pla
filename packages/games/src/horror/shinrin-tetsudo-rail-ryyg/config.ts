import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「森林鉄道の保線」の演出データ。
 * interact 連鎖、zone 発火、人影 hosen / hosen2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinrin-tetsudo-rail-ryyg",
  title: "森林鉄道の保線",
  intro: [
    "夜の森林鉄道。",
    "遠くで、汽笛。",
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
        { type: "subtitle", text: "夜の森林鉄道。線路の保線を、手伝う。", duration: 5 },
        { type: "objective", text: "枕木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "makuragi", label: "枕木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "makuragi" }, volume: 0.6 },
        { type: "subtitle", text: "枕木を数える。往きは百本。戻りは、百一本。", duration: 5 },
        { type: "objective", text: "トロッコを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "torokko", label: "トロッコを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "torokko" }, volume: 0.6 },
        { type: "subtitle", text: "トロッコが、少しずつ、こちらへ、動く。レールは、下りでは、ない。", duration: 5 },
        { type: "objective", text: "信号旗を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hata", label: "信号旗を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "信号旗が、赤に、振られている。誰も、握っていない。", duration: 5 },
        { type: "objective", text: "詰所を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsumesho", label: "詰所を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "tsumesho" }, volume: 0.6 },
        { type: "subtitle", text: "詰所の窓に、制服の影。今日の日付の日誌を、書いている。", duration: 5 },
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
        { type: "subtitle", text: "森の奥で、レールが、きい、と、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hosen", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "線路の先に、作業帽の保線員。つるはしを、地面に、振り下ろし続けている。音は、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hosen", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hosen", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hosen2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "トロッコが、ひとりでに、猛然と、走り出す。保線員が、つるはしを、振りかざして、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hosen2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hosen2", visible: false },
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
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "線路の両側から、森が、せり出す。来た道の枕木が、一本ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hosen2", visible: true },
        { type: "move", target: "hosen2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hosen2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosen2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosen2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "森林鉄道の保線",
          text: "「列車が、まいります」\n翌朝、森林鉄道の枕木が、一本、増えていた。人の骨の、白さで。",
        },
      ],
    })),
  ],
};
