import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スマートスピーカーの聞き返し」の演出データ。
 * interact 連鎖、zone 発火、人影 ss-hito / ss-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "smart-speaker-kikikaeshi-t4n-h4us",
  title: "スマートスピーカーの聞き返し",
  intro: [
    "夜のワンルーム。",
    "スピーカーの待機音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "自宅のワンルーム。夜、ひとりで。", duration: 5 },
        { type: "objective", text: "スピーカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "speaker", label: "スピーカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "speaker" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーの履歴。「さっきの、後ろの声は、誰ですか」。あなたの声で、録音されている。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bed", label: "ベッドを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫のモーター音。その合間に、小さく、息を、殺す音。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "reizouko", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "reizouko" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドの下から、スピーカーと同じ音で、チャイム。もう一台、ある。", duration: 5 },
        { type: "objective", text: "クローゼットを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "closet", label: "クローゼットを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "closet" }, volume: 0.6 },
        { type: "subtitle", text: "クローゼットの中から、小声で、「おやすみなさい」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "「すみません、もう一度、お願いします」スピーカーが、光る。部屋は、静かなまま。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ss-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "クローゼットの扉の隙間から、人影。スピーカーの声と、同じタイミングで、口が動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ss-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ss-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ss-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "クローゼットが開く。中の人影が、スピーカーと同じ声で、「よく、聞き取れませんでした」と、あなたに、顔を近づける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ss-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ss-hito2", visible: false },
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
        { type: "lights", group: "ss", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "部屋の鍵が、勝手に、かかる。スピーカーの光が、赤から、白に変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ss", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ss-hito2", visible: true },
        { type: "move", target: "ss-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ss-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ss-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ss-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スマートスピーカーの聞き返し",
          text: "「お願い、聞こえました」\n翌朝、スピーカーの音声履歴に、新しい録音。あなたの悲鳴。再生すると、その後ろで、クローゼットの扉が、静かに閉まる音。",
        },
      ],
    })),
  ],
};
