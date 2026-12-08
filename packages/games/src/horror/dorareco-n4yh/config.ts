import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ドライブレコーダー」の演出データ。
 * 車庫灯 group garage、ドラレコ画面 rec0〜3（切り替え）と再生ボタン play（interact）、人影 back1 / back2 / rear。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dorareco-n4yh",
  title: "ドライブレコーダー",
  intro: [
    "先週買った中古車。ドラレコの映像を、確認することにした。",
    "夜の車庫には、あなたしかいない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "先週買った中古車。ドラレコに、前の持ち主の映像が残っていると聞いた。", duration: 5 },
        { type: "objective", text: "車の運転席側のモニターで、映像を再生する" },
      ],
    },
    {
      id: "play1",
      when: { type: "interact", target: "play", label: "再生する", maxDistance: 3 },
      unless: ["play2"],
      actions: [
        { type: "visible", target: "rec0", visible: false },
        { type: "visible", target: "rec1", visible: true },
        { type: "sound", sound: "static", at: "player", volume: 0.4 },
        { type: "subtitle", text: "23:41。後部座席に、一人。うつむいて、座っている。……今は、ガレージには、自分しかいない。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 50 },
      unless: ["play1"],
      actions: [
        { type: "visible", target: "rec0", visible: false },
        { type: "visible", target: "rec1", visible: true },
        { type: "sound", sound: "static", at: "player", volume: 0.4 },
        { type: "subtitle", text: "画面が、勝手に再生を始めた。後部座席に、一人。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "play2",
      when: { type: "interact", target: "play", label: "次を再生する", maxDistance: 3 },
      requires: ["play1"],
      unless: ["play3"],
      actions: [
        { type: "visible", target: "rec1", visible: false },
        { type: "visible", target: "rec2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "23:58。後部座席に、人数が、増えている。窓の外のガレージには、自分の背中が、映っている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
        { type: "visible", target: "back1", visible: true },
      ],
    },
    {
      id: "back1-gone",
      when: { type: "lookAway", target: "back1", minAngleDeg: 65 },
      requires: ["play2"],
      actions: [
        { type: "visible", target: "back1", visible: false },
        { type: "visible", target: "back2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "auto2",
      when: { type: "time", at: 120 },
      unless: ["play2"],
      actions: [
        { type: "visible", target: "rec1", visible: false },
        { type: "visible", target: "rec2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "映像が、勝手に進んだ。後部座席の人数が、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "play3",
      when: { type: "interact", target: "play", label: "最後を再生する", maxDistance: 3 },
      requires: ["play2"],
      actions: [
        { type: "visible", target: "rec2", visible: false },
        { type: "visible", target: "rec3", visible: true },
        { type: "lights", group: "garage", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "00:00。運転席に、あなたが映っている。後部座席の全員が、前のめりに、こちらを覗き込んでいる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "車の後ろを、確かめる" },
      ],
    },
    {
      id: "auto3",
      when: { type: "time", at: 175 },
      unless: ["play3"],
      actions: [
        { type: "visible", target: "rec2", visible: false },
        { type: "visible", target: "rec3", visible: true },
        { type: "lights", group: "garage", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "画面の時刻が、00:00になった。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "車の後ろを、確かめる" },
      ],
    },
    {
      id: "rear",
      when: { type: "time", at: 215 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "rear", visible: true },
        { type: "face", target: "rear" },
        { type: "sound", sound: "breath", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "車の後ろに、誰かが、立っている。映像の最後に映っていた、運転席の、顔。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rear", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["rear"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rear" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rear" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ドライブレコーダー",
          text: "中古車販売店の記録では、その車に、前の持ち主はいなかった。\nドラレコの映像は、購入前から、後部座席に人がいる状態で、保存されていた。",
        },
      ],
    })),
  ],
};
