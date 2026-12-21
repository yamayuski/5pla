import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「酒蔵の櫂入れ」の演出データ。
 * interact 連鎖、zone 発火、人影 sake-hito / sake-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakaya-tarukura-sake-b9jv",
  title: "酒蔵の櫂入れ",
  intro: [
    "夜の酒蔵。",
    "泡の弾ける音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の酒蔵。櫂入れを、行う。", duration: 5 },
        { type: "objective", text: "仕込みタンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tank", label: "仕込みタンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの中を覗く。泡の渦の中心に、顔が、薄く、浮かんでは、消える。", duration: 5 },
        { type: "objective", text: "櫂を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kai", label: "櫂を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kai" }, volume: 0.6 },
        { type: "subtitle", text: "櫂を入れる。底に、何かが、当たる。柔らかい。引き上げる、重い。", duration: 5 },
        { type: "objective", text: "酒母の桶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shubo", label: "酒母の桶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shubo" }, volume: 0.6 },
        { type: "subtitle", text: "酒母の桶の表面が、息を、している。ふくらんでは、しぼむ。", duration: 5 },
        { type: "objective", text: "杜氏の日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "杜氏の日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "杜氏の日誌の今日の欄。「三号は、人が入った。今年は、いい酒に、なる」", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ぷつ、ぷつ、と、泡の弾ける音。蔵の空気が、酒と、人の、匂いで、満ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sake-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仕込みタンクの湯気の向こう、半纏の人影。櫂を、ゆっくり、回している。タンクの中に、足が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sake-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sake-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sake-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "タンクの蓋が、吹き飛ぶ。半纏の人影が、もろみの中から、這い出す。全身が、白く、泡立っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sake-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sake-hito2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "蔵の扉が、重く、閉まる。タンクの蓋が、全て、ずれていく。もろみの泡が、床に、這い出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sake-hito2", visible: true },
        { type: "move", target: "sake-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sake-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sake-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sake-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "酒蔵の櫂入れ",
          text: "「いい、さけに、なれ」\n翌朝、三号タンクの新酒は、いつもより、甘く、澄んでいた。蔵の隅に、あなたの前掛けが、濡れて、畳まれていた。",
        },
      ],
    })),
  ],
};
