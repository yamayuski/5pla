import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「囲炉裏の鉤の高さ」の演出データ。
 * 自在鉤 kagi / 囲炉裏 irori の interact 連鎖、人影 child / granny、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "irori-koshi-qlai",
  title: "囲炉裏の鉤の高さ",
  intro: [
    "山あいの古民家の囲炉裏端。",
    "火のはぜる音だけが、座敷に響いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.2, 6] },
  fog: { color: [0.07, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.2 },
        { type: "subtitle", text: "山あいの古民家に泊まる夜。囲炉裏の火が弱い。自在鉤の高さを直す。", duration: 5 },
        { type: "objective", text: "自在鉤を調整する" },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "kagi", label: "鉤を一段下げる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kagi" }, volume: 0.5 },
        { type: "subtitle", text: "鉄瓶が火に近づく。灰の上に、足跡が一つ、増えた。小さい。", duration: 5 },
        { type: "objective", text: "火を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "i1",
      when: { type: "interact", target: "irori", label: "火加減を見る", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "irori" }, volume: 0.5 },
        { type: "subtitle", text: "火の中で、薪が、ぱきんと鳴った。……人の指の、鳴る音に、似ている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "縁側に、赤い着物の子。障子に、背中を向けて、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "child", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "child", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "k2",
      when: { type: "interact", target: "kagi", label: "もう一段、下げる", maxDistance: 3 },
      requires: ["i1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kagi" }, volume: 0.7 },
        { type: "subtitle", text: "足跡が、あなたの座る場所の周りに、輪になった。足の向きは、全部、内向き。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "granny", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "囲炉裏の向こうに、小さな老婆。火を見たまま、手だけを、あなたに差し出している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "granny", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "granny", visible: false },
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
        { type: "lights", group: "minka", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "囲炉裏の火が、消えた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "minka", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "granny", visible: true },
        { type: "move", target: "granny", to: [0, 0, 3.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "granny", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "granny" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "granny" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "囲炉裏の鉤の高さ",
          text: "「あったまったかい」\n翌朝、古民家の囲炉裏の灰には、あなたの寝た場所を中心に、小さな足跡が、輪になって残っていた。",
        },
      ],
    })),
  ],
};
