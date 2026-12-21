import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「時計修理工房の振り子」の演出データ。
 * interact 連鎖、zone 発火、人影 tk-hito / tk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tokei-d-rlb8",
  title: "時計修理工房の振り子",
  intro: [
    "夜の時計修理工房。",
    "無数の針音、油の匂いの静けさ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "店じまい。修理工房の時計を、一つずつ、止めていく。", duration: 5 },
        { type: "objective", text: "振り子時計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "furiko", label: "振り子時計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "furiko" }, volume: 0.6 },
        { type: "subtitle", text: "振り子が、かちりと、止まる。", duration: 5 },
        { type: "objective", text: "作業台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sagyodai", label: "作業台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sagyodai" }, volume: 0.6 },
        { type: "subtitle", text: "作業台の歯車が、ころりと、転がる。", duration: 5 },
        { type: "objective", text: "懐中時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kaichu", label: "懐中時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kaichu" }, volume: 0.6 },
        { type: "subtitle", text: "懐中時計が、かちかちと、速く、鳴る。", duration: 5 },
        { type: "objective", text: "部品棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "buhin", label: "部品棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "buhin" }, volume: 0.6 },
        { type: "subtitle", text: "部品棚の引き出しが、すっと、開く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "懐中時計の裏蓋。あなたの名前と、「残り　五分」の刻印。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "工房の奥。老いた時計師の人影が、拡大鏡を、片目に、着けたまま、あなたの心臓の音を、聞くように、首を、傾けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "すべての時計が、同時に、鳴り響き、時計師の人影が、拡大鏡の目で、あなたの顔へ、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tk-hito2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "勝手口に、錠が、下りる。時計が、一つずつ、同時に、止まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tk-hito2", visible: true },
        { type: "move", target: "tk-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "時計修理工房の振り子",
          text: "「お預かり、期限です」\n翌朝、工房の壁の時計の中に、あなたの鼓動と、同じ速さで動く、一つが、増えている。",
        },
      ],
    })),
  ],
};
