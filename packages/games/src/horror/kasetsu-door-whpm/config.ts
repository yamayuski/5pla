import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「仮設住宅の四号室」の演出データ。
 * 表札 name-2 の look、玄関 door-2/4 の interact、人影 resident / behind、門 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasetsu-door-whpm",
  title: "仮設住宅の四号室",
  intro: [
    "取り壊し前の仮設住宅。夜の通路は静かだ。",
    "忘れ物を取りに、四号室へ向かう。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "取り壊し前の仮設住宅。忘れ物を取りに、四号室へ向かう。", duration: 5 },
        { type: "objective", text: "四号室へ行く" },
      ],
    },
    {
      id: "n1",
      when: { type: "look", target: "name-2", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "表札は全部「山田」。あなたの姓と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "d4",
      when: { type: "interact", target: "door-4", label: "四号室の戸を開ける", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "door-4" }, volume: 0.7 },
        { type: "subtitle", text: "部屋は空っぽ。ただ、玄関に、あなたの靴が、揃えて置いてある。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "resident", visible: true },
        { type: "lights", group: "row", on: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "三号室の前に、人影。表札を、撫でている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "resident", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "resident", visible: false },
        { type: "sound", sound: "knock", at: { node: "door-3" }, volume: 0.8 },
        { type: "subtitle", text: "戸が、内側から、ノックされた。", duration: 5 },
      ],
    },
    {
      id: "d2",
      when: { type: "interact", target: "door-2", label: "二号室の戸を開ける", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "door-2" }, volume: 0.7 },
        { type: "subtitle", text: "中に、食卓。四人分の食事が、湯気を立てている。……あなたの家族の人数。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "row", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "すべての玄関灯が、一斉に、点いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "row", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "behind", visible: true },
        { type: "move", target: "behind", to: [0, 0, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "behind", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "behind" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "behind" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "仮設住宅の四号室",
          text: "「おかえり」\n翌朝、仮設住宅の入居名簿には、四号室に「山田」の名前があった。\n入居日は、今日の日付だった。",
        },
      ],
    })),
  ],
};
