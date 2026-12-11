import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「植物園の標本室の蔓」の演出データ。
 * 標本台帳 daicho → hyouhon → kirifuki → garasu4 の interact 連鎖、zone 発火の蔓、人影 kusa / tsuta、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokubutsuen-onshitsu-4795",
  title: "植物園の標本室の蔓",
  intro: [
    "閉園後の植物園。",
    "温室の奥で、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.05, 0.035], density: 0.04 },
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
        { type: "subtitle", text: "閉園後の植物園。標本室の台帳を、点検する。", duration: 5 },
        { type: "objective", text: "標本台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daicho", label: "標本台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daicho" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の最終行。「ヒト科　一株　採取日：本日」。採取者の欄は、空白。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hyouhon", label: "標本棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hyouhon" }, volume: 0.6 },
        { type: "subtitle", text: "標本の蔓が、台紙から、伸びている。向かう先は、あなたの、足元。", duration: 5 },
        { type: "objective", text: "霧吹きを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kirifuki", label: "霧吹きを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kirifuki" }, volume: 0.6 },
        { type: "subtitle", text: "霧吹きの水が、赤い。吹きかけた標本が、息をするように、膨らむ。", duration: 5 },
        { type: "objective", text: "ガラス戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "garasu4", label: "ガラス戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "garasu4" }, volume: 0.6 },
        { type: "subtitle", text: "ガラス戸の向こうの温室。全ての植物が、こちらへ、向きを変えている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "標本室の床から、蔓が、這い出す。天井の照明が、緑に、染まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kusa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、草の塊のような、人の形。蔦が絡まった腕を、ゆっくり、こちらへ、伸ばしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kusa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kusa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuta", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ガラス戸を割って、蔓の塊が溢れる。中心に、顔。口から、あなたの名前の標本ラベルが、垂れている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuta", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuta", visible: false },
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
        { type: "lights", group: "so", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床板の隙間から、蔓の擦れる音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "so", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuta", visible: true },
        { type: "move", target: "tsuta", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuta", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuta" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuta" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "植物園の標本室の蔓",
          text: "「採取日：本日」\n翌朝、標本室の台帳に、新しい標本が追加されていた。台紙には、あなたの髪が、貼られていた。",
        },
      ],
    })),
  ],
};
