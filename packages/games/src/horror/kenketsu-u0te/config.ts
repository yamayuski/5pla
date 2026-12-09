import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「献血ルーム」の演出データ。
 * 待合室の照明 group wait、ブース group booth、人影 w1〜w3 / nurse、扉 exit-door / booth-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenketsu-u0te",
  title: "献血ルーム",
  intro: [
    "受付終了の札が出た献血ルームに、なぜか自動ドアが開いた。",
    "番号札を取って待つように、と機械が言う。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "受付終了の札が出ている。でも、機械は動いている。", duration: 5 },
        { type: "objective", text: "番号札を取る" },
      ],
    },
    {
      id: "take",
      when: { type: "interact", target: "ticket", label: "番号札を取る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "ticket" }, volume: 0.6 },
        { type: "subtitle", text: "番号札：十三番。待ち人数：……表示が、消えた。", duration: 5 },
        { type: "objective", text: "呼ばれるまで待つ" },
      ],
    },
    {
      id: "call1",
      when: { type: "time", at: 35 },
      requires: ["take"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "「十番の方、一番ブースへどうぞ」", duration: 4 },
        { type: "visible", target: "w1", visible: true },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 70 },
      requires: ["call1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "立ち上がった足音。……誰も座っていない席に、温もりが残っている。", duration: 4 },
      ],
    },
    {
      id: "call2",
      when: { type: "time", at: 80 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "「十一番の方」", duration: 3 },
        { type: "visible", target: "w2", visible: true },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "w2-look",
      when: { type: "look", target: "w2", maxAngleDeg: 25, maxDistance: 9 },
      requires: ["call2"],
      actions: [
        { type: "subtitle", text: "こちらを見ずに、ブースのほうへ歩いていく。足音が、二人分。", duration: 4 },
        { type: "visible", target: "w2", visible: false },
        { type: "sound", sound: "footsteps", at: { node: "booth-door" }, volume: 0.5 },
      ],
    },
    {
      id: "call3",
      when: { type: "time", at: 125 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "「十二番の方」", duration: 3 },
        { type: "visible", target: "w3", visible: true },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "w3-gone",
      when: { type: "lookAway", target: "w3", minAngleDeg: 60 },
      requires: ["call3"],
      actions: [
        { type: "visible", target: "w3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "wait", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 105 },
        { type: "subtitle", text: "「十三番の方、四番ブースへどうぞ」", duration: 5 },
        { type: "objective", text: "四番ブースへ向かう" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "wait", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "電光掲示板は〇〇、〇〇、〇〇。呼出番号の表示が、あなたの番号を越えた。", duration: 5 },
      ],
    },
    {
      id: "open-booth",
      when: { type: "interact", target: "booth-sign", label: "四番ブースへ入る", maxDistance: 3 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "door", door: "booth-door", state: "unlock" },
        { type: "door", door: "booth-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "booth-door" }, volume: 0.7 },
        { type: "lights", group: "booth", on: true },
        { type: "visible", target: "nurse", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ベッドが三つ。人影が、一つ多い。", duration: 5 },
      ],
    },
    {
      id: "auto-open",
      when: { type: "after", trigger: "lock", delay: 32 },
      unless: ["open-booth", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "booth-door", state: "unlock" },
        { type: "door", door: "booth-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "booth-door" }, volume: 0.7 },
        { type: "lights", group: "booth", on: true },
        { type: "visible", target: "nurse", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ブースの扉が、ひとりでに開いた。看護師が、こちらを向いたまま待っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nurse", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["open-booth", "auto-open"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nurse" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "献血ルーム",
          text: "「ご協力ありがとうございました」\n受付の記録には、十三番の方は『本日の来場者なし』と記されていた。\nただ、四番ブースのベッドに、まだ人の形の窪みが残っていた。",
        },
      ],
    })),
  ],
};
