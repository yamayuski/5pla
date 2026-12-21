import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「桟橋の係留ロープ」の演出データ。
 * interact 連鎖、zone 発火、人影 sanbashi-onna / sanbashi-onna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamoi-sanbashi-yoru-sev1",
  title: "桟橋の係留ロープ",
  intro: [
    "夜の漁港。",
    "波が、杭を、叩く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の桟橋。係留ロープを、確認する。", duration: 5 },
        { type: "objective", text: "係留杭を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kui", label: "係留杭を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kui" }, volume: 0.6 },
        { type: "subtitle", text: "ロープが、ぴんと、張っている。船は、とうに、出ているのに。", duration: 5 },
        { type: "objective", text: "ロープを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rope", label: "ロープを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "結んだロープが、ひとりでに、解けて、水へ、引き込まれていく。", duration: 5 },
        { type: "objective", text: "浮きを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ukiwa", label: "浮きを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ukiwa" }, volume: 0.6 },
        { type: "subtitle", text: "浮きに、爪の跡。内側から、叩かれた、凹み。", duration: 5 },
        { type: "objective", text: "氷室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "himuro", label: "氷室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "himuro" }, volume: 0.6 },
        { type: "subtitle", text: "氷室の扉の隙間から、白い息と、水の滴り。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋の下で、ちゃぽん、と、水が、跳ねる。魚では、ない重さの音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sanbashi-onna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋の先端、水際に、立つ濡れた女の影。髪が、水に、長く、垂れて、海まで、続いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sanbashi-onna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sanbashi-onna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sanbashi-onna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "桟橋の杭から、一斉に、濡れた手が、這い上がる。足元の板が、ばきり、と、割れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sanbashi-onna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sanbashi-onna2", visible: false },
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
        { type: "lights", group: "km", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "桟橋の根元の板が、軋んで、沈む。陸への道が、水に、没していく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sanbashi-onna2", visible: true },
        { type: "move", target: "sanbashi-onna2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sanbashi-onna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanbashi-onna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sanbashi-onna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "桟橋の係留ロープ",
          text: "「ひっぱって」\n翌朝、漁港の係留ロープは、全て、海の方向へ、強く、引かれていた。一本だけ、先端が、人の手の形に、結ばれていた。",
        },
      ],
    })),
  ],
};
