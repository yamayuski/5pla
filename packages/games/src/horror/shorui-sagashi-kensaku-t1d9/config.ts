import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「図書館の返却ポスト」の演出データ。
 * interact 連鎖、zone 発火、人影 shisho / shisho2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shorui-sagashi-kensaku-t1d9",
  title: "図書館の返却ポスト",
  intro: [
    "夜の図書館。",
    "遠くで、頁をめくる音。",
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
        { type: "subtitle", text: "夜の図書館。返却ポストを、開けて、中を整理する。", duration: 5 },
        { type: "objective", text: "返却ポストを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "post", label: "返却ポストを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "返却された本。貸出記録が、ない。奥付に、あなたの名前。", duration: 5 },
        { type: "objective", text: "貸出端末を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tanmatsu", label: "貸出端末を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "貸出端末が、起動する。「延滞中：一件。期限：三十年前」。", duration: 5 },
        { type: "objective", text: "書架を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoka", label: "書架を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shoka" }, volume: 0.6 },
        { type: "subtitle", text: "書架の本が、一冊、抜けている。隙間から、目が、覗く。", duration: 5 },
        { type: "objective", text: "閲覧机を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "etsuran", label: "閲覧机を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "etsuran" }, volume: 0.6 },
        { type: "subtitle", text: "閲覧机に、開いたまま、本。頁をめくるたび、文字が、増える。", duration: 5 },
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
        { type: "subtitle", text: "ポストの中で、ことり、と、本の落ちる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shisho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "書架の隙間に、司書。貸出票を、こちらに、突き出し、返却期限を、延々と、読み上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shisho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shisho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shisho2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての書架から、本が、一斉に、飛び出す。司書が、延滞、と、叫びながら、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shisho2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shisho2", visible: false },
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
        { type: "lights", group: "to", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書庫の扉が、閉まる。館内放送が、閉館を、告げ続ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "to", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shisho2", visible: true },
        { type: "move", target: "shisho2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shisho2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisho2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisho2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "図書館の返却ポスト",
          text: "「ご返却、ありがとうございます」\n翌朝、返却ポストの中に、あなたの身分証が、返却されていた。",
        },
      ],
    })),
  ],
};
