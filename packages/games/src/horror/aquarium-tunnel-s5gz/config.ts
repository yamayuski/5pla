import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回遊水槽」の演出データ。
 * 水槽灯 group tank、魚 fish-0〜7（フック freezeFish で泳ぎが止まる）、東の水槽の swimmer（歩く位置に合わせて並走）、
 * 出口側の柵戸 exit-gate、通路の奥に現れる walker、プレート tank-sign / tank-sign-b。zone-N は歩いた位置での演出。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "aquarium-tunnel-s5gz",
  title: "回遊水槽",
  intro: [
    "閉館後の水族館。警備の巡回で、いちばん長い回遊水槽のトンネルを通る。",
    "両側のガラスの向こうを、魚影がゆっくりと流れていく。……魚だけのはずだ。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 14] },
  fog: { color: [0.02, 0.05, 0.08], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.6, 0.8, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 12, color: [0.95, 1, 1] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "青い水影が、通路の床に揺れる。出口は、トンネルの突き当たり。", duration: 5 },
        { type: "objective", text: "トンネルの奥の出口へ進む" },
      ],
    },
    {
      id: "sign-swap",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "tank-sign", visible: false },
        { type: "custom", name: "markTank" },
        { type: "subtitle", text: "水槽のプレートの数字が書き換わった。「魚の数 238匹 + 1」。……何が増えたのだろう。", duration: 6 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "zone-1",
      when: { type: "zone", center: [0, 1.6, 8], radius: 3 },
      actions: [
        { type: "visible", target: "swimmer", visible: true },
        { type: "sound", sound: "drip", at: { node: "swimmer" }, volume: 0.6 },
        { type: "subtitle", text: "右の水槽の中、魚たちの間に、人が一人、まっすぐに立っている。こちらを見ている。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "swimmer-seen",
      when: { type: "look", target: "swimmer", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["zone-1"],
      actions: [{ type: "sound", sound: "whisper", at: { node: "swimmer" }, volume: 0.4 }],
    },
    {
      id: "swimmer-ahead",
      when: { type: "lookAway", target: "swimmer", minAngleDeg: 60 },
      requires: ["swimmer-seen"],
      actions: [
        { type: "move", target: "swimmer", to: [3.0, 0, 16], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離すたびに、水槽の中の人が、こちらより先を歩いている。", duration: 4 },
      ],
    },
    {
      id: "zone-2",
      when: { type: "zone", center: [0, 1.6, 17], radius: 3 },
      actions: [
        { type: "move", target: "swimmer", to: [3.0, 0, 22], duration: 4 },
        { type: "lights", group: "tank", on: false },
        { type: "custom", name: "freezeFish" },
        { type: "subtitle", text: "水槽灯が落ち、魚たちが一斉に動きを止めた。人影だけが、歩き続けている。", duration: 6 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    { id: "tank-back", when: { type: "after", trigger: "zone-2", delay: 3 }, actions: [{ type: "lights", group: "tank", on: true }, { type: "flicker", duration: 1 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "seal",
      when: { type: "zone", center: [0, 1.6, 24], radius: 3 },
      unless: SCARES,
      actions: [
        { type: "door", door: "exit-gate", state: "slam" },
        { type: "door", door: "exit-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 3], volume: 0.9 },
        { type: "lights", group: "tank", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "背後の柵戸が閉まり、水槽灯がすべて消えた。ガラスの向こうで、水が、ごぼ、と動いた。", duration: 6 },
      ],
    },
    {
      id: "crack",
      when: { type: "after", trigger: "seal", delay: 8 },
      actions: [
        { type: "sound", sound: "rumble", at: { node: "swimmer" }, volume: 1 },
        { type: "sound", sound: "drip", at: "behind", volume: 0.9 },
        { type: "visible", target: "swimmer", visible: false },
        { type: "visible", target: "walker", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "ガラスの軋む音。水槽の人影が消えた。……出口の前に、濡れた足音を立てて、誰かが立っている。", duration: 7 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "walker", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["crack"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "walker" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "walker", visible: true }, { type: "jumpscare", figure: "walker" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回遊水槽",
          text: "翌朝、飼育員が数えた回遊水槽の魚は、いつもの二百三十八匹。\nただ、トンネルの床に、水槽の外には無いはずの濡れた足跡が、出口に向かって一列に続いていた。",
        },
      ],
    })),
  ],
};
