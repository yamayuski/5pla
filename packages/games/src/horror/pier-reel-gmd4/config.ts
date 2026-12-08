import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜釣り」の演出データ。
 * 桟橋の街灯 group near / mid / far（手前から z=6, 13, 21）、置き竿 rod、バケツの札 bucket-tag（bucket-tag-b は後半）、
 * 柵戸 gate、人影 ghost（z=22）と drowned（z=24）。フック：lineTug。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pier-reel-gmd4",
  title: "夜釣り",
  intro: [
    "常連に教わった穴場の桟橋。潮の匂いと、ときどき跳ねる魚の音だけ。",
    "小屋の貼り紙には「一人で釣らないこと」とある。……今夜は、一人だ。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.4, 12] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.03 },
  ambient: { intensity: 0.07, color: [0.6, 0.7, 0.95] },
  flashlight: { enabled: false, intensity: 0.6, angleDeg: 40, range: 14, color: [0.9, 0.97, 1] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "街灯が三つ、桟橋の突端まで続いている。真ん中に、置きっぱなしの竿。", duration: 5 },
        { type: "objective", text: "桟橋の竿を調べる" },
      ],
    },
    {
      id: "rod-pull",
      when: { type: "interact", target: "rod", label: "竿を上げる", maxDistance: 2.4 },
      actions: [
        { type: "custom", name: "lineTug" },
        { type: "sound", sound: "thud", at: { node: "rod" }, volume: 0.6 },
        { type: "subtitle", text: "重い。何かが糸の先で、こちらへ引いている。バケツの札が書き換わった。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "rod-auto",
      when: { type: "time", at: 60 },
      unless: ["rod-pull"],
      actions: [
        { type: "custom", name: "lineTug" },
        { type: "subtitle", text: "誰も触っていない竿が、突然しなった。バケツの札が書き換わっている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "far-out",
      when: { type: "time", at: 85 },
      actions: [
        { type: "lights", group: "far", on: false },
        { type: "sound", sound: "drip", at: [0, 0, 24], volume: 0.8 },
        { type: "subtitle", text: "突端の街灯が消えた。ぽちゃん、と何かが水から上がる音。", duration: 5 },
      ],
    },
    {
      id: "ghost-show",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "ghost", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "暗がりの桟橋に、濡れた髪の人が立っている。釣り人……ではない。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "ghost-seen",
      when: { type: "look", target: "ghost", maxAngleDeg: 20, maxDistance: 22 },
      requires: ["ghost-show"],
      actions: [{ type: "sound", sound: "whisper", at: { node: "ghost" }, volume: 0.5 }],
    },
    {
      id: "ghost-move",
      when: { type: "lookAway", target: "ghost", minAngleDeg: 60 },
      requires: ["ghost-seen"],
      actions: [
        { type: "move", target: "ghost", to: [0.3, 0, 14], duration: 0.4 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "目を離した間に、八メートル近づいていた。", duration: 4 },
      ],
    },
    {
      id: "mid-out",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "mid", on: false },
        { type: "visible", target: "ghost", visible: false },
        { type: "sound", sound: "bell", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "浮標の鐘が鳴り、真ん中の街灯が落ちた。竿は、もう無い。", duration: 5 },
        { type: "drone", level: 0.25 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "gate-lock",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "gate", state: "slam" },
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 3], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.7 },
        { type: "lights", group: "near", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 6 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "手前の柵戸が閉まり、最後の街灯も消えた。ライトの先、桟橋の突端に何かいる。", duration: 6 },
        { type: "objective", text: "突端の浮標を確かめる" },
      ],
    },
    {
      id: "drowned-show",
      when: { type: "after", trigger: "gate-lock", delay: 6 },
      actions: [
        { type: "visible", target: "drowned", visible: true },
        { type: "move", target: "drowned", to: [0, 0, 15], duration: 40 },
        { type: "sound", sound: "breath", at: { node: "drowned" }, volume: 0.7 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "水に濡れた人影が、板の軋みとともにこちらへ歩いてくる。", duration: 5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "drowned", maxAngleDeg: 20, maxDistance: 12 },
      requires: ["drowned-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "drowned" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "drowned" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜釣り",
          text: "翌朝、桟橋の端に釣り竿とバケツだけが残されていた。\n札には「釣果 四人」。四人目の名前は、まだ空欄のままだった。",
        },
      ],
    })),
  ],
};
