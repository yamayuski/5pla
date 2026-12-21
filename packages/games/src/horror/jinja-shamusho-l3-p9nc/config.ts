import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「神社の社務所の絵馬」の演出データ。
 * interact 連鎖、zone 発火、人影 js-hito / js-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jinja-shamusho-l3-p9nc",
  title: "神社の社務所の絵馬",
  intro: [
    "神社の夜。",
    "風に鳴る木々、遠い虫の声。",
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
        { type: "subtitle", text: "祭りの前夜。社務所で、絵馬を整理する。", duration: 5 },
        { type: "objective", text: "絵馬の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ema", label: "絵馬の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "ema" }, volume: 0.6 },
        { type: "subtitle", text: "お札の棚。同じ文面のお札が、全部、裏返しに。", duration: 5 },
        { type: "objective", text: "お札の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ofuda", label: "お札の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ofuda" }, volume: 0.6 },
        { type: "subtitle", text: "帳場の帳面。今夜の宿直欄に、あなたの名。墨が、乾いていない。", duration: 5 },
        { type: "objective", text: "帳場を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chouba", label: "帳場を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "chouba" }, volume: 0.6 },
        { type: "subtitle", text: "神棚の鈴が、風もないのに、鳴る。", duration: 5 },
        { type: "objective", text: "神棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kamidana", label: "神棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kamidana" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬の山が、崩れ、あなたの足元に、一枚、滑り込む。", duration: 5 },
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
        { type: "subtitle", text: "絵馬の裏の筆跡が、全て同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "js-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "引き戸のすりガラスの向こう。白い着物の人影が、ゆっくり、近づく。足音は、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "js-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "js-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "js-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "引き戸が砕け、白い着物の人影が、顔を、絵馬の山に、突っ込み、あなたの名を、読み上げる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "js-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "js-hito2", visible: false },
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
        { type: "lights", group: "js", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "引き戸に、外から、札が貼られる。社務所の灯りが、揺れて、消えそうになる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "js", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "js-hito2", visible: true },
        { type: "move", target: "js-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "js-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "js-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "js-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "神社の社務所の絵馬",
          text: "「願い、叶いました」\n翌朝、宮司が絵馬掛けに、新しい一枚を見つける。願い事は、「代わってください」。筆跡は、あなたの。",
        },
      ],
    })),
  ],
};
