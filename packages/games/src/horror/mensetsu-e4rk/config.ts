import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「面接」の演出データ。
 * 待合室灯 group wait、面接室灯 group inner、呼び出しボード call0〜3（切り替え）、入室の看板 knock（interact）、面接室の扉 door-in、人影 cand1〜3 / panel。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mensetsu-e4rk",
  title: "面接",
  intro: [
    "最終面接の待合室。受験番号は044。",
    "スーツの襟を、直した。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.006 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "最終面接の待合室。受験番号は、044。呼び出しを、待つ。", duration: 5 },
        { type: "objective", text: "番号が呼ばれるのを待つ" },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "call0", visible: false },
        { type: "visible", target: "call1", visible: true },
        { type: "visible", target: "cand1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "subtitle", text: "「042番の方、どうぞ」。……041番は、呼ばれたのか？ 誰も、立ち上がらない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "cand1", minAngleDeg: 65 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "cand1", visible: false },
        { type: "door", door: "door-in", state: "unlock" },
        { type: "door", door: "door-in", state: "open" },
        { type: "sound", sound: "creak", at: { node: "door-in" }, volume: 0.5 },
        { type: "door", door: "door-in", state: "close" },
        { type: "subtitle", text: "気づくと、座っていた人が、いない。面接室の扉が、ひとりでに、閉まった。", duration: 5 },
      ],
    },
    {
      id: "c2",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "call1", visible: false },
        { type: "visible", target: "call2", visible: true },
        { type: "visible", target: "cand2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "「043番の方、どうぞ」。番号が、一つ、近づいた。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "c2-gone",
      when: { type: "lookAway", target: "cand2", minAngleDeg: 65 },
      requires: ["c2"],
      actions: [
        { type: "visible", target: "cand2", visible: false },
        { type: "sound", sound: "creak", at: { node: "door-in" }, volume: 0.5 },
        { type: "subtitle", text: "043番の人は、面接室に入ったきり、戻ってこない。扉の隙間から、笑い声が、漏れた。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "c3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "call2", visible: false },
        { type: "visible", target: "call3", visible: true },
        { type: "lights", group: "wait", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cand3", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 1.0 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "「044番の方、どうぞ」。待合室の灯りが、落ちた。座っていたのは、全員、あなたの方を向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "face", target: "cand3" },
        { type: "objective", text: "面接室に入る" },
      ],
    },
    {
      id: "enter",
      when: { type: "interact", target: "knock", label: "入室する", maxDistance: 3 },
      requires: ["c3"],
      unless: SCARES,
      actions: [
        { type: "door", door: "door-in", state: "unlock" },
        { type: "door", door: "door-in", state: "open" },
        { type: "lights", group: "inner", on: true },
        { type: "visible", target: "panel", visible: true },
        { type: "face", target: "panel" },
        { type: "sound", sound: "creak", at: { node: "door-in" }, volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "面接室。長机の向こうに、面接官が、一人。顔の位置に、あなたの履歴書が、貼られている。", duration: 5 },
      ],
    },
    {
      id: "enter-auto",
      when: { type: "time", at: 210 },
      unless: ["enter", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "door-in", state: "unlock" },
        { type: "door", door: "door-in", state: "open" },
        { type: "lights", group: "inner", on: true },
        { type: "visible", target: "panel", visible: true },
        { type: "face", target: "panel" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "面接室の扉が、勝手に開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "panel", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["enter", "enter-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "panel" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "panel" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "面接",
          text: "翌日、会社の人事は言った。本日の最終面接は、実施していません、と。\n受付の名簿には、041から043までの名前が、あなたの筆跡で、書かれていた。",
        },
      ],
    })),
  ],
};
