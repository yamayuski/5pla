import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人交番の来訪者ノート」の演出データ。
 * interact 連鎖、zone 発火、人影 kb-hito / kb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koban-g-1rbt",
  title: "無人交番の来訪者ノート",
  intro: [
    "夜の無人交番。",
    "遠いパトカーのサイレン。",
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
        { type: "subtitle", text: "夜の道に迷い、無人の交番に、駆け込む。", duration: 5 },
        { type: "objective", text: "来訪者ノートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "note", label: "来訪者ノートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "note" }, volume: 0.6 },
        { type: "subtitle", text: "電話が、鳴る。受話器を、取る前に、止まる。", duration: 5 },
        { type: "objective", text: "机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsukue", label: "机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "机の引き出しが、ひとりでに、開く。", duration: 5 },
        { type: "objective", text: "電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa", label: "電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "denwa" }, volume: 0.6 },
        { type: "subtitle", text: "地図の赤い点が、少しずつ、動く。", duration: 5 },
        { type: "objective", text: "地図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chizu", label: "地図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chizu" }, volume: 0.6 },
        { type: "subtitle", text: "外で、自転車の、ブレーキ音。", duration: 5 },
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
        { type: "subtitle", text: "最後のページ。来訪者の名前は、あなた。時刻は、三十分後。まだ、来ていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "裏口の暗がり。制服の警官の人影が、帽子を深くかぶり、直立している。足元に、影が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "警官の人影が、手錠を鳴らし、顔のない顔を、あなたに近づける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kb-hito2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "裏口の鍵が、内側から、かかる。電話が、鳴り続け、赤色灯が、回り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kb-hito2", visible: true },
        { type: "move", target: "kb-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人交番の来訪者ノート",
          text: "「確保」\n翌朝、交番の来訪者ノートに、あなたの字で、新しい来訪者の名前。時刻は、昨夜。",
        },
      ],
    })),
  ],
};
