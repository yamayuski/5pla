import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コインロッカーの鍵番号」の演出データ。
 * interact 連鎖、zone 発火、人影 cl-hito / cl-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoku-d-rd9r",
  title: "コインロッカーの鍵番号",
  intro: [
    "終電後の駅の地下。",
    "遠い電車の風、蛍光灯の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "終電を逃し、荷物を預けようと、ロッカー室へ入る。", duration: 5 },
        { type: "objective", text: "ロッカーの壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "locker", label: "ロッカーの壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "locker" }, volume: 0.6 },
        { type: "subtitle", text: "使用中のロッカーが、中から、軽く、叩かれる。", duration: 5 },
        { type: "objective", text: "精算機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "seisan", label: "精算機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "seisan" }, volume: 0.6 },
        { type: "subtitle", text: "精算機が、勝手に、硬貨を、吐き出す。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "annai", label: "案内板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の文字が、数字に、変わる。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチが、誰かの重みで、きしむ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "精算機の履歴。「預け入れ　二十三時五十九分　延長　未払い」。あなたの時刻。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cl-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロッカー室の奥。コートの人影が、使用中の扉の前に、背を丸めて、鍵を、じっと、見つめている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cl-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cl-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cl-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ロッカーの扉が、一斉に、内側から、ばん、と開き、コートの影が、細く、あなたの方へ、折れ曲がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cl-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cl-hito2", visible: false },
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
        { type: "lights", group: "cl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段のシャッターが、降りる。ロッカーの赤ランプが、全部、点く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cl-hito2", visible: true },
        { type: "move", target: "cl-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cl-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cl-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cl-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コインロッカーの鍵番号",
          text: "「ご返却、お願いします」\n翌朝、清掃員が、使用中のロッカーを、開ける。中は、あなたの靴と、レシート。",
        },
      ],
    })),
  ],
};
