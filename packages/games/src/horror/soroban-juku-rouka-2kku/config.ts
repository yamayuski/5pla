import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「進学塾の自習室の消灯」の演出データ。
 * 席 seki9 → board9 → seiseki → tokei9 の interact 連鎖、zone 発火のチャイム、人影 seito9 / seito10、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "soroban-juku-rouka-2kku",
  title: "進学塾の自習室の消灯",
  intro: [
    "閉室後の進学塾。",
    "遠くで、時計の針の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.08, 0.07], density: 0.02 },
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
        { type: "subtitle", text: "閉室後の自習室。消灯を確認する。", duration: 5 },
        { type: "objective", text: "席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seki9", label: "席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seki9" }, volume: 0.6 },
        { type: "subtitle", text: "机の問題の解答欄。生年月日と今日の日付。その下に、「制限時間　残り五分」。", duration: 5 },
        { type: "objective", text: "ボードを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "board9", label: "ボードを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "board9" }, volume: 0.6 },
        { type: "subtitle", text: "ボードの数式が、少しずつ増える。式の変数は全て、あなたの名前に置き換わる。", duration: 5 },
        { type: "objective", text: "成績表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seiseki", label: "成績表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seiseki" }, volume: 0.6 },
        { type: "subtitle", text: "貼り出された成績の最下位の行。点数は、残り時間。名前は、あなた。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei9", label: "時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "tokei9" }, volume: 0.6 },
        { type: "subtitle", text: "時計の秒針が、逆に回る。針が止まるたび、教室の誰かが、顔を上げる。", duration: 5 },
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
        { type: "subtitle", text: "全ての席から、ペンの走る音。やがて、一斉に、止む。終了のチャイムが、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito9", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "一番奥の席に、制服の生徒。ペンを、止めないまま、ノートに同じ数字を、書き続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito9", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito9", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito10", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "黒板代わりのボードから、長い数式が、人の形に、立ち上がる。足音が、解答欄のように、並ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito10", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito10", visible: false },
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
        { type: "lights", group: "jk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "答案を回収する、影の足音が、列の間を近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito10", visible: true },
        { type: "move", target: "seito10", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito10", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito10" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito10" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "進学塾の自習室の消灯",
          text: "「制限時間　残り五分」\n翌朝、自習室の最後列の席に、あなたの名前の答案が、置かれていた。解答欄は、全て、空白だった。",
        },
      ],
    })),
  ],
};
