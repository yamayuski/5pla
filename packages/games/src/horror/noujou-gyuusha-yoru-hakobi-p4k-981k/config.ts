import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「牛舎の夜の見回り」の演出データ。
 * interact 連鎖、zone 発火、人影 gy-hito / gy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "noujou-gyuusha-yoru-hakobi-p4k-981k",
  title: "牛舎の夜の見回り",
  intro: [
    "夜の牛舎。",
    "牛の、静かな、息。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の牛舎。三回目の見回り。", duration: 5 },
        { type: "objective", text: "牛の柵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "saku", label: "牛の柵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "柵の中の牛。数えると、昨日より、一頭、多い。ひとつだけ、目が、人の、目。", duration: 5 },
        { type: "objective", text: "飼料袋を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shiryou", label: "飼料袋を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shiryou" }, volume: 0.6 },
        { type: "subtitle", text: "飼料袋が、噛まれた跡。袋の口に、人の、歯形。", duration: 5 },
        { type: "objective", text: "搾乳機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sakunyuu", label: "搾乳機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sakunyuu" }, volume: 0.6 },
        { type: "subtitle", text: "搾乳機のタンク。白い液体が、ゆっくり、赤みを帯びる。", duration: 5 },
        { type: "objective", text: "ランタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lantern", label: "ランタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "lantern" }, volume: 0.6 },
        { type: "subtitle", text: "ランタンの灯が、牛舎の奥へ、引かれるように、傾く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牛たちが、ぴたり、と、咀嚼を止める。全頭が、あなたの背後を、見た。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "牛舎の奥、四つん這いの人影。牛の群れの、いちばん後ろに、並んで、藁を、噛んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "四つん這いの人影が、人の顔で、「もぉ」と鳴く。顔を、歪ませ、あなたの顔の前まで、ずるずる、這ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gy-hito2", visible: false },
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
        { type: "lights", group: "gy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "牛舎の戸が、牛の群れで、塞がれる。柵が、すべて、あなたの方へ、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gy-hito2", visible: true },
        { type: "move", target: "gy-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "牛舎の夜の見回り",
          text: "「もぉ」\n翌朝、牛舎の頭数が、一頭、増えていた。その牛は、作業着の、袖を、もそもそと、噛んでいた。",
        },
      ],
    })),
  ],
};
