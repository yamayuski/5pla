import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社員食堂の配膳ライン」の演出データ。
 * 配膳ライン line → kenbaiki → kondate → henkyaku の interact 連鎖、zone 発火の消灯、人影 shain / chourishi、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuushuu-shokudo-gvtg",
  title: "社員食堂の配膳ライン",
  intro: [
    "夜勤明けの社員食堂。",
    "遠くで、食器の、触れ合う音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.07, 0.06], density: 0.01 },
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
        { type: "subtitle", text: "夜勤明けの社員食堂。一人分の朝食を、ラインから、取る。", duration: 5 },
        { type: "objective", text: "配膳ラインを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "line", label: "配膳ラインを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "line" }, volume: 0.6 },
        { type: "subtitle", text: "トレイに、味噌汁と、ご飯。取った覚えのない小鉢が、一つ、増える。中身は、指の形の、ごぼう。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenbaiki", label: "食券機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenbaiki" }, volume: 0.6 },
        { type: "subtitle", text: "食券機。「本日の定食：あなた」。ボタンが、押されて、赤く、光る。", duration: 5 },
        { type: "objective", text: "献立表を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kondate", label: "献立表を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kondate" }, volume: 0.6 },
        { type: "subtitle", text: "献立表。「主菜：社員（夜勤明け）」。調理済みの欄に、チェックが、付いている。", duration: 5 },
        { type: "objective", text: "返却口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "henkyaku", label: "返却口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却口の奥から、「ごちそうさま」。誰かの手が、食べ終えた皿を、出し続ける。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "食堂の照明が、一つずつ、落ちる。調理場から、包丁を研ぐ音が、聞こえ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shain", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "返却口の前に、社員が、一人。空のトレイを、持ったまま、立っている。トレイの上に、置かれた手。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shain", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shain", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chourishi", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "調理場の暗がりから、割烹着の調理師。包丁を持ったまま、「いただきます」と、微笑む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chourishi", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chourishi", visible: false },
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
        { type: "lights", group: "ks3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗い調理場から、包丁を研ぐ音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chourishi", visible: true },
        { type: "move", target: "chourishi", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chourishi", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chourishi" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社員食堂の配膳ライン",
          text: "「いただきます」\n翌朝、社員食堂のメニューに、あなたの名前の定食が、追加されていた。売り切れの札が、掛かっていた。",
        },
      ],
    })),
  ],
};
