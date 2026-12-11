import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「五重塔の特別拝観」の演出データ。
 * 記帳 kichou → shinbashira → kaidan6 → zushi の interact 連鎖、zone 発火の鈴、人影 haikansha / butsuzo、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tennoji-gojunoto-b8n0",
  title: "五重塔の特別拝観",
  intro: [
    "夜間特別拝観の五重塔。",
    "遠くで、鐘の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.035, 0.02], density: 0.04 },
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
        { type: "subtitle", text: "夜間特別拝観の最終日。五重塔の見回り。", duration: 5 },
        { type: "objective", text: "拝観記帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kichou", label: "拝観記帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kichou" }, volume: 0.6 },
        { type: "subtitle", text: "記帳の最後の行。拝観者、あなた。「到着：三百年前」。", duration: 5 },
        { type: "objective", text: "心柱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinbashira", label: "心柱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "shinbashira" }, volume: 0.6 },
        { type: "subtitle", text: "心柱に、耳を当てる。柱の内側から、規則正しい、鼓動。", duration: 5 },
        { type: "objective", text: "階段を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaidan6", label: "階段を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaidan6" }, volume: 0.6 },
        { type: "subtitle", text: "階段を登り戻ると、一階だった。何階に登っても、必ず、この部屋に着く。", duration: 5 },
        { type: "objective", text: "厨子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "zushi", label: "厨子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zushi" }, volume: 0.6 },
        { type: "subtitle", text: "厨子の仏像の向きが、変わっている。さっきまで、正面を、向いていた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "塔のどこかで、鈴が、一つずつ、鳴り出す。五つ、全ての階から。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haikansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗がりの隅で、合掌する拝観者。ずっと、同じ姿勢。数珠から、何かが、ぽたぽた、落ちている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haikansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haikansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "butsuzo", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "厨子の扉が開き、仏像が、ゆっくり、こちらを、向く。笑っている。口が、人の歯。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "butsuzo", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "butsuzo", visible: false },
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
        { type: "lights", group: "gj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "厨子の扉が、わずかに、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "butsuzo", visible: true },
        { type: "move", target: "butsuzo", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "butsuzo", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "butsuzo" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "butsuzo" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "五重塔の特別拝観",
          text: "「ようこそ、五層目へ」\n翌朝、五重塔の相輪に、衣類が引っかかっていた。階段の記帳には、拝観者の数が、一人多く記されていた。",
        },
      ],
    })),
  ],
};
