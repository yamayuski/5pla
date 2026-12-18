import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「国道沿いのドライブイン」の演出データ。
 * interact 連鎖、zone 発火、人影 di-hito / di-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drivein-g7-sgfk",
  title: "国道沿いのドライブイン",
  intro: [
    "雨の夜のドライブイン。",
    "雨音、古いレコードの針音。",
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
        { type: "subtitle", text: "雨宿り。店内に入り、ジュークボックスを見る。", duration: 5 },
        { type: "objective", text: "ジュークボックスを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "juke", label: "ジュークボックスを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "juke" }, volume: 0.6 },
        { type: "subtitle", text: "カウンターの椅子が、一つずつ、回る。", duration: 5 },
        { type: "objective", text: "カウンターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "counter", label: "カウンターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "counter" }, volume: 0.6 },
        { type: "subtitle", text: "食品サンプルが、湯気を、立てる。", duration: 5 },
        { type: "objective", text: "食品サンプルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sample", label: "食品サンプルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "sample" }, volume: 0.6 },
        { type: "subtitle", text: "公衆電話が、鳴る。出ると、車のエンジン音。", duration: 5 },
        { type: "objective", text: "公衆電話を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denwa", label: "公衆電話を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "denwa" }, volume: 0.6 },
        { type: "subtitle", text: "厨房で、鉄板が、焼ける音。", duration: 5 },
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
        { type: "subtitle", text: "曲名の欄が、全て、『あなたの鼻歌』。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "di-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "厨房の入口。エプロン姿の人影が、手に、ぬるいコーヒーを、持ち、微笑している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "di-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "di-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "di-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "エプロンの人影が、カウンターを、飛び越え、コーヒーポットを、あなたの顔へ、傾ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "di-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "di-hito2", visible: false },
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
        { type: "lights", group: "di", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "入口の扉が、自動で、鍵を、閉める。店内の電球が、奥から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "di", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "di-hito2", visible: true },
        { type: "move", target: "di-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "di-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "di-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "di-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "国道沿いのドライブイン",
          text: "「いらっしゃいませ、また」\n翌朝、路肩に、鍵の掛かった車。店の席に、冷めたコーヒーが、二杯。",
        },
      ],
    })),
  ],
};
