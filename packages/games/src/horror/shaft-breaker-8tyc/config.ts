import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「昇降機の保守点検」の演出データ。
 * ブレーカー br-1〜3 の interact 連鎖、照明 group mech、エレベーター扉 lift-door、人影 tech。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shaft-breaker-8tyc",
  title: "昇降機の保守点検",
  intro: [
    "ビルの地下、機械室。停電で止まったエレベーターの復旧を頼まれた。",
    "ブレーカーは三つ。順番に入れる。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 11] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "停電したビルの機械室。ブレーカーを入れ直す当番だった。", duration: 5 },
        { type: "objective", text: "ブレーカー1を入れる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "br-1", label: "ブレーカー1を入れる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "br-1" }, volume: 0.7 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "階数表示が B2 から B1 へ。上がってくる？ 誰も乗っていないはずなのに。", duration: 5 },
        { type: "objective", text: "ブレーカー2を入れる" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "br-2", label: "ブレーカー2を入れる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "br-2" }, volume: 0.7 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "表示が 1 を越えて 4、7、13…と進んでいく。このビルは五階建てだ。", duration: 5 },
        { type: "objective", text: "ブレーカー3を入れる" },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b3",
      when: { type: "interact", target: "br-3", label: "ブレーカー3を入れる", maxDistance: 3 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "br-3" }, volume: 0.7 },
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "mech", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 105 },
        { type: "subtitle", text: "エレベーターの到着音。……ここは地下二階だ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "slow",
      when: { type: "time", at: 120 },
      unless: ["b3"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pipe" }, volume: 0.6 },
        { type: "subtitle", text: "昇降路の中から、ワイヤーを叩く規則正しい音。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "b3", delay: 25 },
      unless: SCARES,
      actions: [
        { type: "lights", group: "mech", on: true },
        { type: "flicker", duration: 0.6 },
      ],
    },
    {
      id: "open",
      when: { type: "after", trigger: "b3", delay: 8 },
      actions: [
        { type: "door", door: "lift-door", state: "unlock" },
        { type: "door", door: "lift-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "lift-door" }, volume: 0.8 },
        { type: "visible", target: "tech", visible: true },
        { type: "heartbeat", bpm: 125 },
        { type: "subtitle", text: "扉の奥に、作業着の人影。ヘルメットの下に、顔がない。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tech", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["b3"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tech" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tech" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "昇降機の保守点検",
          text: "「点検、完了しました」\n翌朝のビルの保守記録には、昨夜の作業者の名前が書かれていた。\nその人物は十年前に、この昇降路で亡くなっている。",
        },
      ],
    })),
  ],
};
