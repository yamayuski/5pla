import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「百度参り」の演出データ。
 * 参道の石灯籠 lantern-1〜5（灯り group l1〜l5）。灯籠は「見つめると消える」。百度石 stone と残り回数 count-a/b/c、
 * 戻り門 path-gate、拝殿の扉 shrine-door と miko。zone-N は歩いた距離に応じた回数表示の変化。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const gaze = (n: number) => ({
  id: `gaze-${n}`,
  when: { type: "look" as const, target: `lantern-${n}`, maxAngleDeg: 12, maxDistance: 9 },
  actions: [
    { type: "lights" as const, group: `l${n}`, on: false },
    { type: "sound" as const, sound: "whisper" as const, at: "behind" as const, volume: 0.4 },
  ],
});

export const config: HorrorConfig = {
  slug: "shrine-path-m5th",
  title: "百度参り",
  intro: [
    "山の上の古い神社へ、願掛けのお百度参りに来た。参道に人影はない。",
    "しおりに書いてある。「灯籠は見つめぬこと。振り返らぬこと」。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.4, 20] },
  fog: { color: [0.02, 0.03, 0.025], density: 0.03 },
  ambient: { intensity: 0.06, color: [0.7, 0.8, 0.9] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 38, range: 12, color: [1, 0.95, 0.85] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.3 },
        { type: "subtitle", text: "竹の葉擦れの音。石灯籠の火が、参道の奥まで点々と続いている。", duration: 5 },
        { type: "objective", text: "百度石に手を合わせてから、拝殿へ向かう" },
      ],
    },
    {
      id: "pray",
      when: { type: "interact", target: "stone", label: "手を合わせる", maxDistance: 2.4 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "stone" }, volume: 0.5 },
        { type: "subtitle", text: "「あと 百度」。ここから拝殿まで、往復すれば百度になるのだという。", duration: 5 },
        { type: "objective", text: "拝殿へ向かう（灯籠を見つめない）" },
      ],
    },
    gaze(1),
    gaze(2),
    gaze(3),
    gaze(4),
    gaze(5),
    // ---- 小さな異変 ----
    {
      id: "count-b",
      when: { type: "zone", center: [0, 1.6, 22], radius: 3 },
      actions: [
        { type: "visible", target: "count-a", visible: false },
        { type: "visible", target: "count-b", visible: true },
        { type: "subtitle", text: "背後で、さっきの百度石の数字が変わった音がした。「あと 三度」。まだ半分も来ていないのに。", duration: 6 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "steps",
      when: { type: "time", at: 110 },
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "砂利を踏む音が、自分の歩幅より半拍遅れてついてくる。振り返ってはいけない。", duration: 6 },
        { type: "drone", level: 0.15 },
      ],
    },
    {
      id: "bell",
      when: { type: "time", at: 160 },
      actions: [
        { type: "sound", sound: "bell", at: [0, 3, 46], volume: 0.8 },
        { type: "lights", group: "l5", on: false },
        { type: "subtitle", text: "拝殿の鈴が、ひとりでに鳴った。奥の灯籠が一つ、消える。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "seal",
      when: { type: "zone", center: [0, 1.6, 38], radius: 3 },
      unless: SCARES,
      actions: [
        { type: "door", door: "path-gate", state: "slam" },
        { type: "door", door: "path-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 3], volume: 0.9 },
        { type: "visible", target: "count-b", visible: false },
        { type: "visible", target: "count-c", visible: true },
        { type: "lights", group: "l1", on: false },
        { type: "lights", group: "l2", on: false },
        { type: "lights", group: "l3", on: false },
        { type: "lights", group: "l4", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "遠くで門が閉まる音。灯籠がすべて消え、百度石は「あと 零度」を示した。", duration: 6 },
        { type: "objective", text: "拝殿の扉を開ける" },
      ],
    },
    {
      id: "open-shrine",
      when: { type: "interact", target: "shrine-door", label: "拝殿の扉を開ける", maxDistance: 3 },
      requires: ["seal"],
      unless: SCARES,
      actions: [
        { type: "door", door: "shrine-door", state: "open" },
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "creak", at: { node: "shrine-door" }, volume: 0.8 },
        { type: "sound", sound: "breath", at: { node: "miko" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉の奥に、白い衣の人が背を向けて座っている。ゆっくりと、首だけが振り返る。", duration: 6 },
      ],
    },
    {
      id: "open-auto",
      when: { type: "after", trigger: "seal", delay: 40 },
      unless: ["open-shrine", ...SCARES],
      actions: [
        { type: "door", door: "shrine-door", state: "open" },
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "creak", at: { node: "shrine-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "拝殿の扉が、ひとりでに開いた。中で何かが、こちらを向く。", duration: 5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "miko", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["open-shrine", "open-auto"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "miko" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "visible", target: "miko", visible: true }, { type: "jumpscare", figure: "miko" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "百度参り",
          text: "翌朝、宮司は百度石の脇に、真新しい靴を一足見つけた。\n百度石の数字は「あと 零度」のまま。参道の灯籠は一本残らず、本殿の方を向いていた。",
        },
      ],
    })),
  ],
};
