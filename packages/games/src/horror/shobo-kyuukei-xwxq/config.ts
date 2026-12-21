import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「消防署の仮眠室」の演出データ。
 * 指令盤 shirei → shutsudo → bouka → bed2 の interact 連鎖、zone 発火の出動ベル、人影 shobo / shobo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shobo-kyuukei-xwxq",
  title: "消防署の仮眠室",
  intro: [
    "当直の消防署。",
    "遠くで、サイレンが、遠ざかる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.04, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "当直の消防署。仮眠室で、出動指令を待つ。", duration: 5 },
        { type: "objective", text: "指令盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shirei", label: "指令盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shirei" }, volume: 0.6 },
        { type: "subtitle", text: "出動指令。現場は、この消防署。出動車両は、ゼロ台。", duration: 5 },
        { type: "objective", text: "出動表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shutsudo", label: "出動表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shutsudo" }, volume: 0.6 },
        { type: "subtitle", text: "出動表の最下行。「帰署：未」。隊員名の欄は、全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "防火服を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bouka", label: "防火服を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bouka" }, volume: 0.6 },
        { type: "subtitle", text: "防火服が、濡れている。煤の匂い。袖の中に、焦げた、手の形が、残っている。", duration: 5 },
        { type: "objective", text: "二段ベッドを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bed2", label: "二段ベッドを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bed2" }, volume: 0.6 },
        { type: "subtitle", text: "二段ベッドの上段で、誰かが、寝返りを打つ。毛布から、煤が、降ってくる。", duration: 5 },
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
        { type: "subtitle", text: "出動ベルが、鳴り響く。照明が、赤く、回転し始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shobo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車庫の入口に、防火服の隊員。ヘルメットの下は、真っ黒。ホースを持ったまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shobo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shobo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shobo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "煙の奥から、焼け焦げた隊員。「救助、願います」と、あなたの前で、手を伸ばす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shobo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shobo2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "煙の中から、救助を求める声が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shobo2", visible: true },
        { type: "move", target: "shobo2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shobo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shobo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shobo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "消防署の仮眠室",
          text: "「出動、願います」\n翌朝、消防署の出動記録に、「火災、署内」と、あなたの筆跡で、書かれていた。鎮火の記録は、なかった。",
        },
      ],
    })),
  ],
};
