import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漁船の船室の柄杓」の演出データ。
 * interact 連鎖、zone 発火、人影 ama-h / ama-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "funayurei-gyosen-hx0b",
  title: "漁船の船室の柄杓",
  intro: [
    "夜の漁船。",
    "波が、船腹を、叩く音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "夜の海。漁船の船室で、網の巻き上げを、待つ。", duration: 5 },
        { type: "objective", text: "柄杓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hishaku", label: "柄杓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hishaku" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外から、声。「ひしゃく、かせ」。柄杓が、触れてもいないのに、揺れている。", duration: 5 },
        { type: "objective", text: "底の抜けた柄杓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sokonuke", label: "底の抜けた柄杓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sokonuke" }, volume: 0.6 },
        { type: "subtitle", text: "底の抜けた柄杓が、一つだけ、濡れていない。外の声が、それを、求めている。", duration: 5 },
        { type: "objective", text: "船窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sokumado", label: "船窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sokumado" }, volume: 0.6 },
        { type: "subtitle", text: "船窓に、白い手が、ぺたり、と、張りつく。指の数が、多い。", duration: 5 },
        { type: "objective", text: "海図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaizu", label: "海図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaizu" }, volume: 0.6 },
        { type: "subtitle", text: "海図の航路が、じわりと、滲む。行き先が、「沈む」に、変わっていく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船窓を、こつ、こつ、と叩く音。波の音とは、違う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ama-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船窓の外、波間に、白い人影が、浮いている。ずぶ濡れの手を、窓から、差し入れ、何かを、求めている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ama-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ama-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ama-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "船窓が、割れ、無数の白い手が、船室へ、雪崩れ込む。海水と共に、柄杓を握った手が、あなたを、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ama-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ama-h2", visible: false },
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
        { type: "lights", group: "fy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "船室の床に、海水が、染み出す。船窓が、一つずつ、白い手で、覆われる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ama-h2", visible: true },
        { type: "move", target: "ama-h2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ama-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ama-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ama-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漁船の船室の柄杓",
          text: "「ひしゃく、かせ」\n翌朝、漁船は、無人で、岸に、漂着した。船室には、底の抜けた、柄杓だけが、残されていた。",
        },
      ],
    })),
  ],
};
