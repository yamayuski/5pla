import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ビニールハウスの温度計」の演出データ。
 * 温度計 thermo / 換気扇 fan の interact 連鎖、人影 picker / shape、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "vinyl-house-hn6d",
  title: "ビニールハウスの温度計",
  intro: [
    "夜のビニールハウス。",
    "湿った熱気と、虫の声が、満ちている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.05, 0.07, 0.05], density: 0.018 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の農園のビニールハウス。温室の温度を確かめて、換気扇を回す当番。", duration: 5 },
        { type: "objective", text: "温度計を確かめる" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "thermo", label: "温度計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "thermo" }, volume: 0.5 },
        { type: "subtitle", text: "三十度。真夜中なのに、湿った熱気。換気扇を回さないと。", duration: 5 },
        { type: "objective", text: "換気扇を回す" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "fan", label: "換気扇を回す", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "fan" }, volume: 0.6 },
        { type: "subtitle", text: "羽根が回る。……風は、内側へ、吹いている。温度計は、三十一度。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "picker", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畝の間に、麦わら帽子の人。背中を向けて、トマトを数えている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "picker", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "picker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "thermo", label: "もう一度、温度計を見る", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "thermo" }, volume: 0.6 },
        { type: "subtitle", text: "三十六度。人の体温のような数字。列の看板は「本日の列 7」。一本、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "shape", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥のビニールが、内側から、人の形に膨らんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "shape", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "shape", visible: false },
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
        { type: "lights", group: "house", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "換気扇が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "house", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shape", visible: true },
        { type: "move", target: "shape", to: [0, 0, 8], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shape", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shape" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shape" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ビニールハウスの温度計",
          text: "ビニールが、破れた。\n翌朝の収穫量の記録には、収穫物の欄に、人の背丈ほどの重さが、書き込まれていた。",
        },
      ],
    })),
  ],
};
