import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ランニングマシンの背中」の演出データ。
 * interact 連鎖、zone 発火、人影 jm-hito / jm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jimu-treadmill-d6-zwc2",
  title: "ランニングマシンの背中",
  intro: [
    "夜のジム。",
    "ベルトの、回転音。",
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
        { type: "subtitle", text: "深夜のジム。ひとり、走り始める。", duration: 5 },
        { type: "objective", text: "ランニングマシンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mashin", label: "ランニングマシンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "step", at: { node: "mashin" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中の自分が、一歩、遅れて、走っている。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kagami", label: "鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "ダンベルラックの数が、ひとつずつ、減っていく。", duration: 5 },
        { type: "objective", text: "ダンベルラックを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rakku", label: "ダンベルラックを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "rakku" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーから、誰かの、荒い息。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rokka", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "rokka" }, volume: 0.6 },
        { type: "subtitle", text: "マシンの速度が、勝手に、上がっていく。", duration: 5 },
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
        { type: "subtitle", text: "隣のマシンの画面に、あなたの、体重が、表示される。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "フロアの奥、ジャージの人影。マシンの上を、休まず、走り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "走る人影が、マシンから、跳ぶ。止まらない足が、床を、鳴らして、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jm-hito2", visible: false },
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
        { type: "lights", group: "jm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ジムの自動ドアが、ロック。マシンが、全て、最高速で、回り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jm-hito2", visible: true },
        { type: "move", target: "jm-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ランニングマシンの背中",
          text: "「本日の走行距離　新記録」\n翌朝、無人のジム。全てのマシンの画面に、同じ名前。あなたの、名前。",
        },
      ],
    })),
  ],
};
