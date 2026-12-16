import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「砂嵐の深夜番組」の演出データ。
 * interact 連鎖、zone 発火、人影 sa-hito / sa-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sunaarashi-tv-y3-cj4t",
  title: "砂嵐の深夜番組",
  intro: [
    "夜のアパート。",
    "砂嵐の、ノイズ。",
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
        { type: "subtitle", text: "残業帰り。テレビをつけたまま、居間で、寝落ちする。", duration: 5 },
        { type: "objective", text: "テレビを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "terebi", label: "テレビを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "terebi" }, volume: 0.6 },
        { type: "subtitle", text: "画面の中の自分の、後ろに、誰かが、立っている。", duration: 5 },
        { type: "objective", text: "リモコンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "remokon", label: "リモコンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "remokon" }, volume: 0.6 },
        { type: "subtitle", text: "リモコンの電池が、抜けている。それでも、チャンネルが、変わる。", duration: 5 },
        { type: "objective", text: "ちゃぶ台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chabu", label: "ちゃぶ台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chabu" }, volume: 0.6 },
        { type: "subtitle", text: "ちゃぶ台の湯呑みが、ひとりでに、冷めていく。", duration: 5 },
        { type: "objective", text: "窓のカーテンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "curtain", label: "窓のカーテンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "curtain" }, volume: 0.6 },
        { type: "subtitle", text: "カーテンの裾から、裸足の足先が、のぞく。", duration: 5 },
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
        { type: "subtitle", text: "砂嵐が、一瞬、この部屋を、映した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sa-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅、カーテンの前。人影が、テレビの方へ、顔を向けて、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sa-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sa-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sa-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "テレビの画面から、手が、のびる。砂嵐の中の、人影が、あなたの、肩を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sa-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sa-hito2", visible: false },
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
        { type: "lights", group: "sa", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関の鍵が、内側から、閉まる。テレビの音量が、勝手に、最大に。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sa", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sa-hito2", visible: true },
        { type: "move", target: "sa-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sa-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sa-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sa-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "砂嵐の深夜番組",
          text: "「放送を終了します」\n翌朝、テレビは、まだ、砂嵐。画面の隅に、ソファに、座る、あなた。",
        },
      ],
    })),
  ],
};
