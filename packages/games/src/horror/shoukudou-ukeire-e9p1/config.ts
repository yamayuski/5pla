import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「食堂の最後の食券」の演出データ。
 * interact 連鎖、zone 発火、人影 itamae / itamae2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoukudou-ukeire-e9p1",
  title: "食堂の最後の食券",
  intro: [
    "夜の社員食堂。",
    "遠くで、冷蔵庫の唸り。",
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
        { type: "subtitle", text: "夜の社員食堂。券売機を、点検する。", duration: 5 },
        { type: "objective", text: "券売機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenbaiki", label: "券売機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenbaiki" }, volume: 0.6 },
        { type: "subtitle", text: "券売機のボタンが、全て、売り切れ。一つだけ、点灯。「本日の定食　あなた」。", duration: 5 },
        { type: "objective", text: "配膳カウンターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "counter2", label: "配膳カウンターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "counter2" }, volume: 0.6 },
        { type: "subtitle", text: "配膳カウンターに、定食の盆。箸が、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "盆の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bon", label: "盆の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bon" }, volume: 0.6 },
        { type: "subtitle", text: "盆の山の一番上に、食べ残しの盆。箸の跡が、人の歯形。", duration: 5 },
        { type: "objective", text: "厨房の暖簾を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "noren", label: "厨房の暖簾を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "noren" }, volume: 0.6 },
        { type: "subtitle", text: "暖簾が、揺れる。奥で、まな板を、叩く音が、一定の間隔で。", duration: 5 },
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
        { type: "subtitle", text: "厨房の奥で、換気扇が、一回転、止まった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "itamae", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配膳カウンターの奥に、割烹着の人影。ゆっくり、包丁を、研いでいる。何も、切るものは、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "itamae", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "itamae", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "itamae2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暖簾が、一気に払われる。厨房から、無数の手が、皿を、突き出し、あなたの口へ、押し込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "itamae2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "itamae2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "券売機が、勝手に、チケットを、吐き出す。厨房の包丁の音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "itamae2", visible: true },
        { type: "move", target: "itamae2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "itamae2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "itamae2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "食堂の最後の食券",
          text: "「お待たせしました」\n翌朝、食堂の食券は、一枚、余っていた。「定食　一名様」。裏に、あなたの名前が、小さく、書かれていた。",
        },
      ],
    })),
  ],
};
