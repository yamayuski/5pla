import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜の海水浴場の監視塔」の演出データ。
 * interact 連鎖、zone 発火、人影 oyogite / oyogite2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaisuiyoku-oyogi-mu7s",
  title: "夜の海水浴場の監視塔",
  intro: [
    "夜の海。",
    "波の音が、近づく。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "閉場後の海水浴場。監視塔から、沖を見張る。", duration: 5 },
        { type: "objective", text: "監視台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kanshi", label: "監視台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kanshi" }, volume: 0.6 },
        { type: "subtitle", text: "沖の赤い浮きが、さっきより、岸に近い。浮きの下に、人の頭が、浮いている。", duration: 5 },
        { type: "objective", text: "救命浮輪を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ukiwa", label: "救命浮輪を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ukiwa" }, volume: 0.6 },
        { type: "subtitle", text: "救命浮輪の紐が、濡れている。海の方へ、引っ張られた跡。", duration: 5 },
        { type: "objective", text: "旗竿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hata", label: "旗竿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "旗が、無風なのに、はためく。海の方向へ、旗が、あなたを、手招く。", duration: 5 },
        { type: "objective", text: "ライフジャケットを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jaket", label: "ライフジャケットを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "jaket" }, volume: 0.6 },
        { type: "subtitle", text: "ライフジャケットが、一着、足りない。砂に、足跡が、海から、上がっている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "波の間から、笛の音が、一度、聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oyogite", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "波打ち際に、濡れた海水パンツの人影。ゆっくり、浜に上がり、あなたの足跡を、辿っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oyogite", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oyogite", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oyogite2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "波が、一斉に引く。海藻まみれの影が、砂を蹴って、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oyogite2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oyogite2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "潮が、急に満ちる。浜への階段が、波に呑まれ、退路が、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oyogite2", visible: true },
        { type: "move", target: "oyogite2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oyogite2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyogite2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oyogite2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜の海水浴場の監視塔",
          text: "「助けて」\n翌朝、監視台の下に、あなたのサンダルだけが、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
