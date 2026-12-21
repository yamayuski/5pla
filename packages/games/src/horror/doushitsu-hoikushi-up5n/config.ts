import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「墓地管理事務所の埋葬記録」の演出データ。
 * 区画図 kukaku → maisou → shabel → bohyou の interact 連鎖、zone 発火の土の音、人影 sankeisha / sankeisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doushitsu-hoikushi-up5n",
  title: "墓地管理事務所の埋葬記録",
  intro: [
    "霊園の管理事務所の夜。",
    "遠くで、風が、墓標を鳴らす。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.035, 0.035, 0.04], density: 0.04 },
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
        { type: "subtitle", text: "霊園の管理事務所。翌日の埋葬記録を、確認する。", duration: 5 },
        { type: "objective", text: "区画図を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kukaku", label: "区画図を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kukaku" }, volume: 0.6 },
        { type: "subtitle", text: "区画図の空き区画が、昨日より、一つ、少ない。新しい区画の番号は、あなたの誕生日。", duration: 5 },
        { type: "objective", text: "埋葬台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "maisou", label: "埋葬台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "maisou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の明日の欄。「埋葬　一名」。喪主の欄は、あなた。故人の欄は、空白。", duration: 5 },
        { type: "objective", text: "シャベルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shabel", label: "シャベルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shabel" }, volume: 0.6 },
        { type: "subtitle", text: "シャベルの刃が、湿った土に、汚れている。柄に、爪の跡。穴を、内側から、掘った跡。", duration: 5 },
        { type: "objective", text: "窓の墓標を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bohyou", label: "窓の墓標を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "bohyou" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、新しい墓標に、名前が、彫られていく。刻む音が、聞こえる。あなたの名。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "墓地全体で、土を掻く音が、一斉に、始まる。事務所の床が、微かに、振動する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sankeisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の墓標の列に、参拝者の影。線香を、供えるように、屈んでいる。何も、持っていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sankeisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sankeisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sankeisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外の、新しい墓標の前の土が、盛り上がる。泥まみれの手が、地面から、突き出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sankeisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sankeisha2", visible: false },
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
        { type: "lights", group: "dh2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓の外の、土の盛り上がりが、事務所へ、向かう。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dh2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sankeisha2", visible: true },
        { type: "move", target: "sankeisha2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sankeisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sankeisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sankeisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "墓地管理事務所の埋葬記録",
          text: "「ご安置、完了」\n翌朝、霊園の区画図に、新しい墓標が一つ。名前は、あなた。没年は、昨日の日付だった。",
        },
      ],
    })),
  ],
};
