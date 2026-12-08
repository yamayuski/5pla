import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ジュークボックス」の演出データ。
 * 店内灯 group diner、ジュークボックス灯 group juke、曲ボタン track1〜3（interact）、人影 g1〜g4 / cook。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drivein-z8ya",
  title: "ジュークボックス",
  intro: [
    "雨の国道。閉店して久しいドライブインに、雨宿りで入った。",
    "店内は、埃っぽい。……奥のジュークボックスだけが、光っている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 10] },
  fog: { color: [0.04, 0.03, 0.02], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "国道沿いの、閉店して久しいドライブイン。雨宿りのつもりで、入った。", duration: 5 },
        { type: "objective", text: "店内を見て回る" },
      ],
    },
    {
      id: "juke-look",
      when: { type: "look", target: "jukebox", maxAngleDeg: 35, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "ジュークボックスだけが、点灯している。電気は、通っていないはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "track1", label: "曲を選ぶ（1）", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.5 },
        { type: "visible", target: "g1", visible: true },
        { type: "subtitle", text: "一曲目。古いバラード。……奥のボックス席に、客が一人、座っている。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "track2", label: "曲を選ぶ（2）", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.5 },
        { type: "visible", target: "g2", visible: true },
        { type: "visible", target: "g3", visible: true },
        { type: "subtitle", text: "二曲目。曲名は空白。……カウンターと窓際にも、客が座った。誰も、こちらを見ない。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "g1", minAngleDeg: 65 },
      requires: ["t1"],
      actions: [
        { type: "visible", target: "g1", visible: false },
        { type: "visible", target: "g4", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "auto-t",
      when: { type: "time", at: 80 },
      unless: ["t1"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.5 },
        { type: "visible", target: "g1", visible: true },
        { type: "subtitle", text: "ジュークボックスが、勝手に、曲を、選んだ。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "track3", label: "曲を選ぶ（3）", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.6 },
        { type: "lights", group: "diner", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "face", target: "g1" },
        { type: "face", target: "g2" },
        { type: "face", target: "g3" },
        { type: "face", target: "g4" },
        { type: "visible", target: "g4", visible: true },
        { type: "subtitle", text: "三曲目の曲名は、あなたの名前。店の電気が落ち、客が、全員、こちらを向いた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 150 },
      unless: ["t3"],
      actions: [
        { type: "lights", group: "diner", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "bell", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "曲が、止まった。店の電気が、全部、落ちた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "cook",
      when: { type: "time", at: 195 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "cook", visible: true },
        { type: "face", target: "cook" },
        { type: "sound", sound: "whisper", at: { node: "cook" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "厨房の窓から、白い服の人が、こちらを覗いている。「ハンバーグ、できましたよ」", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cook", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["cook"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cook" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ジュークボックス",
          text: "翌日、廃業したドライブインの解体業者は、閉鎖された店内で、電源のない、ジュークボックスを見つけた。\n選曲履歴には、あなたの名前が、一曲だけ、記録されていた。",
        },
      ],
    })),
  ],
};
