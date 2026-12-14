import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「聴力検査ブース」の演出データ。
 * interact 連鎖、zone 発火、人影 jb-hito / jb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jibi-choryoku-booth-q2d-qwrf",
  title: "聴力検査ブース",
  intro: [
    "耳鼻科の夜。",
    "防音室の、耳鳴り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "耳鼻科の検査室。聴力検査。", duration: 5 },
        { type: "objective", text: "防音ブースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "booth", label: "防音ブースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "booth" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドホンの音。検査音のすき間に、ささやき。「みぎ、みぎ、みぎ」", duration: 5 },
        { type: "objective", text: "ヘッドホンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "headphone", label: "ヘッドホンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "headphone" }, volume: 0.6 },
        { type: "subtitle", text: "ボタンを押すたび、足音が、一歩、近づく。押さなければ、止まる。", duration: 5 },
        { type: "objective", text: "ボタンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pushbtn", label: "ボタンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "pushbtn" }, volume: 0.6 },
        { type: "subtitle", text: "グラフの曲線。聴力ではなく、足音の距離。ゼロに、近づいている。", duration: 5 },
        { type: "objective", text: "オージオグラムを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "graph", label: "オージオグラムを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "graph" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドホンが、外れない。耳に、ぴたりと、吸いつく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ピー。高い音。そのあと、ぴた、ぴた、と、廊下の足音。ブースの中だと、はっきり聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブースのガラス窓の外、白衣の人影。ヘッドホンの片耳を、自分の耳に、当てている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ブースのドアが、外から、ゆっくり開く。人影の耳が、ない。穴の奥から、あなたの声が、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jb-hito2", visible: false },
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
        { type: "lights", group: "jb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ブースの扉に、外から、鍵がかかる。ヘッドホンの音が、すべて、あなたの心臓の音に、なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "move", target: "jb-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "聴力検査ブース",
          text: "「聞こえてますね、よかった」\n翌朝、検査室のカルテ。「聴力：極めて良好。特に、扉の外の、声」。ヘッドホンは、まだ、あたたかかった。",
        },
      ],
    })),
  ],
};
