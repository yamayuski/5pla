import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「CT撮影室の息止め」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja5 / kanja6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ct-satsuei-shitsu-xbew",
  title: "CT撮影室の息止め",
  intro: [
    "夜の病院のCT室。",
    "装置の冷却音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の病院。CT撮影室の、機器を点検する。", duration: 5 },
        { type: "objective", text: "CT装置を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ctsoh", label: "CT装置を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ctsoh" }, volume: 0.6 },
        { type: "subtitle", text: "操作卓の画像。撮影された断面に、二つの影。一つは、あなた。もう一つは、すぐ後ろ。", duration: 5 },
        { type: "objective", text: "操作卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sosa2", label: "操作卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sosa2" }, volume: 0.6 },
        { type: "subtitle", text: "防護衣が、床に、落ちている。さっきまで、掛かっていた位置に、膨らんだ影。", duration: 5 },
        { type: "objective", text: "防護衣を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "boigo", label: "防護衣を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "boigo" }, volume: 0.6 },
        { type: "subtitle", text: "装置のアナウンス。「次の方、どうぞ」。誰もいない待合から、足音。", duration: 5 },
        { type: "objective", text: "鉛のドアを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "namari", label: "鉛のドアを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "namari" }, volume: 0.6 },
        { type: "subtitle", text: "撮影画像が、次々と切り替わる。全て、あなたの、骨。肋骨の隙間に、手の形。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "機械が、ひとりでに、低く、唸り始める。「息を、止めてください」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "CTの寝台に、患者衣の人影。寝台は、ゆっくり、あなたの方へ、動いている。顔の部分が、ぼやけて、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "装置が、唸りを上げて、高速回転する。寝台から起き上がった人影の、体の中身が、透けて、見える。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja6", visible: false },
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
        { type: "lights", group: "ct", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鉛のドアが、ゆっくり、閉まっていく。「息を、止めてください」。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ct", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja6", visible: true },
        { type: "move", target: "kanja6", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "CT撮影室の息止め",
          text: "「はい、楽にしてください」\n翌朝、撮影ログに、あなたの検査記録が、残っていた。所見の欄は、「体内に、異物　一名」。",
        },
      ],
    })),
  ],
};
