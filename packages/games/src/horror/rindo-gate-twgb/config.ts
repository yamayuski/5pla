import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「林道ゲートの南京錠」の演出データ。
 * 錠 lock-a/b・ゲート gate の interact 連鎖、人影 driver / watcher、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rindo-gate-twgb",
  title: "林道ゲートの南京錠",
  intro: [
    "夜の林道の入口。",
    "ゲートの鎖が、小さく、鳴っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.05, 0.05], density: 0.016 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の林道。入口のゲートの錠を、確かめて回る見回り当番。", duration: 5 },
        { type: "objective", text: "南京錠を確かめる" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "lock-a", label: "南京錠を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "lock-a" }, volume: 0.5 },
        { type: "subtitle", text: "掛かっている。……掛け直したはずの錠が、手の中で、カチリと開いた。", duration: 5 },
        { type: "objective", text: "もう一つの錠を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "l2",
      when: { type: "interact", target: "lock-b", label: "もう一つの錠を確かめる", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lock-b" }, volume: 0.6 },
        { type: "subtitle", text: "こちらも開いている。ゲートの向こうで、エンジンのかかる音。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "奥の車の傍に、人影。テールランプの赤を背に、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gate", label: "ゲートを閉める", maxDistance: 3 },
      requires: ["l2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.7 },
        { type: "subtitle", text: "閉めた瞬間、ゲートが、内側から、押し返された。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "watcher", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "木立の間に、背の高い人影。道路脇の切り株の数が、一つ、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "watcher", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "watcher", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "rindo", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "テールランプが、全部、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rindo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "driver", visible: true },
        { type: "move", target: "driver", to: [0, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "林道ゲートの南京錠",
          text: "「通行止めですよ」\n翌朝、林道の管理日誌には、見回り当番の欄に、夜明け前の日付で「帰らず」と記されていた。",
        },
      ],
    })),
  ],
};
