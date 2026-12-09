import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養蜂場の巣箱点検」の演出データ。
 * 燻煙器 smoker / 巣箱 hive-1〜3 の interact 連鎖、人影 swarm / keeper、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoho-kinuya-p73f",
  title: "養蜂場の巣箱点検",
  intro: [
    "夜明け前の養蜂場。",
    "巣箱の羽音が、まだ、眠っていない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.03, 0.05, 0.04], density: 0.018 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜明け前の養蜂場。巣箱を、順に点検する。ミツバチは、静かに、羽音を立てている。", duration: 5 },
        { type: "objective", text: "燻煙器を点ける" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "smoker", label: "燻煙器を点ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "smoker" }, volume: 0.5 },
        { type: "subtitle", text: "煙が、ひとりでに、人の顔の形に、巣箱の方へ、流れていく。", duration: 5 },
        { type: "objective", text: "一番群を開ける" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hive-1", label: "一番群を開ける", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hive-1" }, volume: 0.7 },
        { type: "subtitle", text: "羽音の中に、「おはよう」。蜜蝋の巣房が、全部、六角形でなく、四角い。", duration: 5 },
        { type: "objective", text: "二番群を開ける" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "hive-2", label: "二番群を開ける", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hive-2" }, volume: 0.7 },
        { type: "subtitle", text: "「ここだよ」「おそいよ」。蜂が、あなたの口の形に、集まっている。", duration: 5 },
        { type: "objective", text: "三番群を開ける" },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "swarm", visible: true },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "小屋の脇に、黒い塊。蜂の、群れが、人の背丈に、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "swarm", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "swarm", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "h3",
      when: { type: "interact", target: "hive-3", label: "三番群を開ける", maxDistance: 3 },
      requires: ["h2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hive-3" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "subtitle", text: "蓋の裏。蜜蝋の板に、人の顔の型。目鼻の凹みが、あなたと、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
        { type: "flicker", duration: 0.6 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "keeper", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "巣箱の列の奥に、白い防護服の人影。面布の中は、暗くて、見えない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "keeper", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "keeper", visible: false },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "yohojo", on: false },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.05, duration: 3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "柵の扉が、羽音で、ふさがった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yohojo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "keeper", visible: true },
        { type: "move", target: "keeper", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養蜂場の巣箱点検",
          text: "「そろそろ、蜜を、採りましょう」\n翌週、あなたの蜂蜜が、直売所に並んだ。ラベルには、あなたの顔に似た、巣房の絵が描かれていた。",
        },
      ],
    })),
  ],
};
