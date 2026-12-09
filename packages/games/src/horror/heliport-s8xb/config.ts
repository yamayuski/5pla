import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋上のH」の演出データ。
 * 着陸灯 group a/b/c、点検盤 panel、人影 d1〜3 / pilot、扉 stair-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "heliport-s8xb",
  title: "屋上のH",
  intro: [
    "病院屋上のヘリポート。着陸灯の定期点検。",
    "夜の風が強く、遠くの街の灯りが小さい。",
  ],
  spawn: { position: [0, 1.6, 3.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "病院の屋上。ヘリポートの着陸灯を、三基、点検する。", duration: 5 },
        { type: "objective", text: "着陸灯A、B、Cを順に点ける" },
      ],
    },
    {
      id: "heli",
      when: { type: "time", at: 15 },
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "shake", intensity: 0.01, duration: 3 },
        { type: "subtitle", text: "ヘリの音が、頭上から降りてくる。空には、何も飛んでいない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "a",
      when: { type: "interact", target: "light-a", label: "着陸灯Aを点ける", maxDistance: 3 },
      actions: [
        { type: "lights", group: "a", on: true },
        { type: "sound", sound: "thud", at: { node: "light-a" }, volume: 0.5 },
        { type: "visible", target: "d1", visible: true },
        { type: "subtitle", text: "A点灯。パッドの上に、人影が一つ。……搬送の準備か？", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "d1", minAngleDeg: 65 },
      requires: ["a"],
      actions: [
        { type: "visible", target: "d1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b",
      when: { type: "interact", target: "light-b", label: "着陸灯Bを点ける", maxDistance: 3 },
      requires: ["a"],
      actions: [
        { type: "lights", group: "b", on: true },
        { type: "sound", sound: "thud", at: { node: "light-b" }, volume: 0.5 },
        { type: "visible", target: "d1", visible: true },
        { type: "visible", target: "d2", visible: true },
        { type: "subtitle", text: "B点灯。人影が二つ。担架を囲むように、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "d2", minAngleDeg: 65 },
      requires: ["b"],
      actions: [
        { type: "move", target: "d1", to: [-1, 0, 10], duration: 3 },
        { type: "move", target: "d2", to: [1, 0, 11], duration: 3 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c",
      when: { type: "interact", target: "light-c", label: "着陸灯Cを点ける", maxDistance: 3 },
      requires: ["b"],
      actions: [
        { type: "lights", group: "c", on: true },
        { type: "sound", sound: "thud", at: { node: "light-c" }, volume: 0.5 },
        { type: "visible", target: "d3", visible: true },
        { type: "subtitle", text: "C点灯。三つ目。三人とも、こちらを向いている。ヘリの音が、止まった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "drone", level: 0.3 },
      ],
    },
    {
      id: "out",
      when: { type: "time", at: 170 },
      actions: [
        { type: "lights", group: "a", on: false },
        { type: "lights", group: "b", on: false },
        { type: "lights", group: "c", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "着陸灯が、いっせいに落ちた。階段室の扉の灯りだけが残る。", duration: 5 },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "階段室に戻る" },
      ],
    },
    {
      id: "door",
      when: { type: "interact", target: "panel", label: "階段室の扉を確かめる", maxDistance: 3 },
      requires: ["out"],
      actions: [
        { type: "door", door: "stair-door", state: "lock" },
        { type: "sound", sound: "rattle", at: { node: "stair-door" }, volume: 0.8 },
        { type: "subtitle", text: "扉が、開かない。内側から、押さえられている。", duration: 4 },
        { type: "heartbeat", bpm: 128 },
      ],
    },
    {
      id: "pilot",
      when: { type: "after", trigger: "door", delay: 6 },
      requires: ["door"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "pilot", visible: true },
        { type: "lights", group: "a", on: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "着陸灯Aだけが、ひとりでに点いた。パイロットが、パッドの端に立っている。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 260 },
      unless: ["pilot", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "pilot", visible: true },
        { type: "lights", group: "a", on: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pilot", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["pilot", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pilot" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pilot" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋上のH",
          text: "翌朝、屋上の警備記録には「ヘリ着陸　三件」と記されていた。\n病院の搬送記録には、その時間のヘリ要請は一件もなかった。",
        },
      ],
    })),
  ],
};
