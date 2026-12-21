import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「墓地管理事務所の埋葬台帳」の演出データ。
 * 埋葬台帳 daichou → kukaku → senko → mado7 の interact 連鎖、zone 発火の煙、人影 mourner / moja、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoubousha-gyoukou-6n74",
  title: "墓地管理事務所の埋葬台帳",
  intro: [
    "夜の市営霊園。",
    "遠くで、風の、通る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.04, 0.035], density: 0.04 },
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
        { type: "subtitle", text: "夜の市営霊園。明日の埋葬予定を、台帳と照合する。", duration: 5 },
        { type: "objective", text: "埋葬台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daichou", label: "埋葬台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳に、明日の欄。「埋葬：一件。喪主：不在」。区画番号は、新しい。", duration: 5 },
        { type: "objective", text: "区画図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kukaku", label: "区画図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kukaku" }, volume: 0.6 },
        { type: "subtitle", text: "区画図の赤丸が、一マスずつ、事務所の方へ、移動している。", duration: 5 },
        { type: "objective", text: "線香立てを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senko", label: "線香立てを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senko" }, volume: 0.6 },
        { type: "subtitle", text: "線香が、勝手に、一本、灯る。煙が、あなたの背後へ、流れる。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado7", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado7" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、墓石の列が、事務所を、囲むように、並び替わっている。", duration: 5 },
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
        { type: "subtitle", text: "事務所の灯りが、線香の煙で、霞む。外の墓石が、軋みを立てる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mourner", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の墓の間に、喪服の人。線香の煙の向こうで、深く、頭を下げ続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mourner", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mourner", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "moja", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "事務所の外の闇から、土まみれの白装束。台帳を抱え、自分の区画を、探して、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "moja", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "moja", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "煙の奥から、土を、踏む音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "moja", visible: true },
        { type: "move", target: "moja", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "moja", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "moja" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "moja" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "墓地管理事務所の埋葬台帳",
          text: "「ご案内します」\n翌朝、霊園の台帳に、あなたの名前で、新しい区画が、登録されていた。喪主の欄は、空白だった。",
        },
      ],
    })),
  ],
};
