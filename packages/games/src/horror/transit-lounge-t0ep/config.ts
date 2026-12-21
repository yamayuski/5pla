import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「乗り継ぎラウンジの案内板」の演出データ。
 * 案内板 fids / ゲート受付 gate の interact 連鎖、人影 pax / crew、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "transit-lounge-t0ep",
  title: "乗り継ぎラウンジの案内板",
  intro: [
    "深夜の空港の乗り継ぎラウンジ。",
    "案内板の灯りだけが、床に映っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜の空港。乗り継ぎ待ちで、ラウンジに一人。最終便の案内板を確かめる。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "fids", label: "案内板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "fids" }, volume: 0.6 },
        { type: "subtitle", text: "便名の下の数字が、あなたの座席番号に変わっている。搭乗口は、11。", duration: 5 },
        { type: "objective", text: "ゲート受付へ" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gate", label: "ゲート受付に向かう", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gate" }, volume: 0.5 },
        { type: "subtitle", text: "受付は無人。モニターに、搭乗者の名簿。一番上が、あなたの名前。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "pax", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベンチの端に、搭乗客。みんな、搭乗券を握ったまま、あなたを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "pax", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "pax", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "f2",
      when: { type: "interact", target: "fids", label: "もう一度、案内板を見る", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "fids" }, volume: 0.7 },
        { type: "subtitle", text: "搭乗口は「10」。「最終便」の横に、「遅延」の文字は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "crew", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ゲートの奥に、客室乗務員。笑顔のまま、搭乗口を指している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "crew", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "crew", visible: false },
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
        { type: "lights", group: "lounge", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「最終のご案内です」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lounge", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "crew", visible: true },
        { type: "move", target: "crew", to: [0, 0, 7], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "crew", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "crew" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "crew" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "乗り継ぎラウンジの案内板",
          text: "「ご搭乗、お待ちしておりました」\n翌朝、空港の搭乗者記録に、行き先のない便の、搭乗者が一名、表示されていた。",
        },
      ],
    })),
  ],
};
