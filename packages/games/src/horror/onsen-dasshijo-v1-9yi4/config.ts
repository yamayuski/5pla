import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「足湯の湯けむり」の演出データ。
 * interact 連鎖、zone 発火、人影 ou-hito / ou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-dasshijo-v1-9yi4",
  title: "足湯の湯けむり",
  intro: [
    "湯けむりの夜。",
    "湯の、ちゃぷちゃぷという、音。",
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
        { type: "subtitle", text: "温泉街の夜。足湯で、ひと休み。", duration: 5 },
        { type: "objective", text: "足湯の縁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ashiyu", label: "足湯の縁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ashiyu" }, volume: 0.6 },
        { type: "subtitle", text: "隣の席の湯面に、波紋。足は、見えない。", duration: 5 },
        { type: "objective", text: "手ぬぐい掛けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tenugui", label: "手ぬぐい掛けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenugui" }, volume: 0.6 },
        { type: "subtitle", text: "手ぬぐい掛けの手ぬぐいが、一枚ずつ、湿っていく。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "touro", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "touro" }, volume: 0.6 },
        { type: "subtitle", text: "石灯籠の火が、人の吐息で、ゆらぐ。", duration: 5 },
        { type: "objective", text: "看板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kanban", label: "看板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kanban" }, volume: 0.6 },
        { type: "subtitle", text: "看板の文字。「湯は　止めておりません」の下、新しい一行。「出られません」", duration: 5 },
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
        { type: "subtitle", text: "湯の中で、足首に、何かが、触れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯けむりの奥、浴衣の人影。足湯に、じっと、浸かっている。顔は、湯気で見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯けむりが、一気に晴れる。足湯の縁に、浴衣の人影が、ずらりと、並び、一斉に、振り向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ou-hito2", visible: false },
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
        { type: "lights", group: "ou", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "湯けむりが、濃くなる。足が、湯から、抜けない。出口の方向が、わからない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ou", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ou-hito2", visible: true },
        { type: "move", target: "ou-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "足湯の湯けむり",
          text: "「ゆっくり、して、いってね」\n翌朝、足湯の底に、ずらりと並ぶ足跡。一番新しいのは、あなたの足と、同じ大きさ。",
        },
      ],
    })),
  ],
};
