import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「区役所の夜間窓口」の演出データ。
 * 発券機 ticket / 窓口 window-a・b の interact 連鎖、人影 citizen / clerk、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kuyakusho-yakan-qwad",
  title: "区役所の夜間窓口",
  intro: [
    "区役所の夜間窓口、閉庁間際のロビー。",
    "呼出表示の赤い数字だけが、動いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "区役所の夜間窓口。ぎりぎり間に合った。まず、整理券を取る。", duration: 5 },
        { type: "objective", text: "整理券を取る" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "ticket", label: "整理券を取る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ticket" }, volume: 0.5 },
        { type: "subtitle", text: "券の番号は「０３９」。表示は「０３７」。あと二つ。……前に、誰もいないのに。", duration: 5 },
        { type: "objective", text: "呼ばれるのを待つ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "window-a", label: "窓口を確かめる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "window-a" }, volume: 0.6 },
        { type: "subtitle", text: "ピンポーン。「０３８番の方」。窓口の奥は、無人。呼ばれた人は、いない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "citizen", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合に、人。整理券を握って、うつむいている。券の数字が、揃って、「０３９」。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "citizen", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "citizen", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "w2",
      when: { type: "interact", target: "window-b", label: "もう一つの窓口を見る", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "window-b" }, volume: 0.7 },
        { type: "subtitle", text: "ピンポーン。「０３９番の方」。あなたの番号。窓口の奥に、手が、手招きしている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口の奥に、職員。書類を揃えたまま、こちらを、見ている。表示は「０４０」。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "lobby", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「受付時間は、終了いたしました」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lobby", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "clerk", visible: true },
        { type: "move", target: "clerk", to: [3, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "clerk", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "clerk" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "区役所の夜間窓口",
          text: "「お待たせいたしました。０３９番の方」\n翌朝、窓口の処理記録には、あなたの氏名で、除籍の届出が、受理されていた。",
        },
      ],
    })),
  ],
};
