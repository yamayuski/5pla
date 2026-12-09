import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「離島の最終便」の演出データ。
 * 時刻表示 board / 鐘 bell の interact 連鎖、人影 waiter / climber、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ritto-sanbashi-4ge7",
  title: "離島の最終便",
  intro: [
    "離島の桟橋、最終便の待合。",
    "潮の匂いと、杭に当たる波の音。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 11] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "離島の桟橋。島を出る最終便を待つ。時刻表示は、二十二時四十分着。", duration: 5 },
        { type: "objective", text: "時刻表示を確かめる" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "board", label: "時刻表示を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "board" }, volume: 0.5 },
        { type: "subtitle", text: "「到着 22:39」。一分、戻った。船は、まだ、来ない。", duration: 5 },
        { type: "objective", text: "鐘を鳴らして待つ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w1",
      when: { type: "interact", target: "bell", label: "鐘を鳴らす", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "bell" }, volume: 0.7 },
        { type: "subtitle", text: "鐘の音が、海の向こうから、返ってきた。少し遅れて。人の声で。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "wa1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "waiter", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "待合のベンチの端に、人。キャリーバッグを握って、ずっと、海を見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "wa1-gone",
      when: { type: "lookAway", target: "waiter", minAngleDeg: 70 },
      requires: ["wa1"],
      actions: [
        { type: "visible", target: "waiter", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "board", label: "もう一度、時刻を見る", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "board" }, volume: 0.7 },
        { type: "subtitle", text: "「到着 22:34」。名簿の欄に、乗船予定者「七名」。いるのは、あなた一人。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "climber", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "桟橋の縁に、濡れた手。海から、誰かが、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "climber", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "climber", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "pier", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "最終便の汽笛が、足元の水の底から、鳴った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pier", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "climber", visible: true },
        { type: "move", target: "climber", to: [0, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "climber", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "climber" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "climber" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "離島の最終便",
          text: "「乗船、お待ちしておりました」\n翌朝、桟橋の乗船名簿には、七名ぶんの欄に、全員、あなたの筆跡で、名前が書かれていた。",
        },
      ],
    })),
  ],
};
