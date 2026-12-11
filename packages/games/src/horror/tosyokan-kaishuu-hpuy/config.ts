import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公民館の和室での通夜準備」の演出データ。
 * interact 連鎖、zone 発火、人影 ojisan / ojisan2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tosyokan-kaishuu-hpuy",
  title: "公民館の和室での通夜準備",
  intro: [
    "町の公民館の和室。",
    "遠くで、お経のような、声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "町の公民館。通夜の準備を、手伝う。", duration: 5 },
        { type: "objective", text: "祭壇を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "saidan", label: "祭壇を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saidan" }, volume: 0.6 },
        { type: "subtitle", text: "芳名帳の筆頭。「喪主　あなたの名字」。故人の名前の欄が、空白。", duration: 5 },
        { type: "objective", text: "座布団の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zabuton3", label: "座布団の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zabuton3" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、故人の分、足りない。数えるたび、一枚ずつ、減っていく。", duration: 5 },
        { type: "objective", text: "芳名帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "houmei", label: "芳名帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "houmei" }, volume: 0.6 },
        { type: "subtitle", text: "焼香台の灰に、指で書いた、文字。「次は、あなた」。", duration: 5 },
        { type: "objective", text: "焼香台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoukou", label: "焼香台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shoukou" }, volume: 0.6 },
        { type: "subtitle", text: "祭壇の遺影。昨夜より、少し、若い。あなたの、今の顔に、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "線香の煙が、一筋、あなたに向かって、真っ直ぐ、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ojisan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座布団に、喪服の男が、正座している。遺影を、見たまま、ずっと、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ojisan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ojisan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ojisan2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "祭壇の遺影の中の顔が、ずるりと、前に、せり出す。額縁から、あなたの顔をした男が、這い出した。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ojisan2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ojisan2", visible: false },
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
        { type: "lights", group: "tk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遺影の顔が、一瞬、笑って、元に戻る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ojisan2", visible: true },
        { type: "move", target: "ojisan2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ojisan2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojisan2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ojisan2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公民館の和室での通夜準備",
          text: "「お待ちしておりました」\n翌日の通夜に、遺影はなく、祭壇の中央には、空の額縁。参列者全員が、あなたを、見ていた。",
        },
      ],
    })),
  ],
};
