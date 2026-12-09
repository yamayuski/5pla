import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「滝見展望台の水音」の演出データ。
 * 双眼鏡 binoculars / 案内板 info の interact 連鎖、ゾーン z1、人影 viewer / wet、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taki-tenbodai-ekou",
  title: "滝見展望台の水音",
  intro: [
    "夜の滝見展望台。",
    "轟音と飛沫が、暗がりに満ちている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 14] },
  fog: { color: [0.04, 0.06, 0.08], density: 0.016 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "夜の滝見展望台。最終バスを逃して、屋根のある展望台で夜を明かす。轟音で、自分の声も聞こえない。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "binoculars", label: "双眼鏡をのぞく", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "binoculars" }, volume: 0.5 },
        { type: "subtitle", text: "滝の流れの中に、人の形の白い影。その口が、あなたと、同じタイミングで動く。", duration: 5 },
        { type: "objective", text: "案内板を読む" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "i1",
      when: { type: "interact", target: "info", label: "案内板を読む", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "info" }, volume: 0.7 },
        { type: "subtitle", text: "轟音の中に、話し声。「先月、駅で、言った」。あなたの独り言と、同じ内容。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "v1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "viewer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "手すりの先に、人影。滝を見たまま、あなたと同じ姿勢で、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "v1-gone",
      when: { type: "lookAway", target: "viewer", minAngleDeg: 70 },
      requires: ["v1"],
      actions: [
        { type: "visible", target: "viewer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 12], radius: 2.5 },
      requires: ["i1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.7 },
        { type: "lights", group: "deck", on: false },
        { type: "subtitle", text: "滝の音が、急に、静まった。その代わり、耳元で、はっきり、あなたの声。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "wet", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "飛沫の中に、濡れた人影。手すりを、乗り越えようとしている。……こちら側へ。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "wet", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "wet", visible: false },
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
        { type: "lights", group: "deck", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 118 },
        { type: "subtitle", text: "轟音が、止んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "deck", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "wet", visible: true },
        { type: "move", target: "wet", to: [0, 0, 9], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "wet", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "wet" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "wet" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "滝見展望台の水音",
          text: "「聞こえてた？　ずっと、ここで」\n翌朝、展望台の記帳ノートには、あなたの筆跡で、毎晩の日付が、一年分、続いていた。",
        },
      ],
    })),
  ],
};
