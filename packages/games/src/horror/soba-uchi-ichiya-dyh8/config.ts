import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蕎麦打ちの一夜」の演出データ。
 * interact 連鎖、zone 発火、人影 soba-hito / soba-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "soba-uchi-ichiya-dyh8",
  title: "蕎麦打ちの一夜",
  intro: [
    "大晦日の夜。",
    "粉が、ふわりと、舞う。",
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
        { type: "subtitle", text: "大晦日の夜。蕎麦を、打つ。", duration: 5 },
        { type: "objective", text: "打ち台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "uchidai", label: "打ち台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uchidai" }, volume: 0.6 },
        { type: "subtitle", text: "蕎麦切り包丁の刃に、髪が、一本。切り分けた麺の中に、まだ、残っている。", duration: 5 },
        { type: "objective", text: "延べ棒を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nobebou", label: "延べ棒を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nobebou" }, volume: 0.6 },
        { type: "subtitle", text: "茹で釜の湯が、ひとりでに、沸く。蓋が、がたがた、鳴る。", duration: 5 },
        { type: "objective", text: "蕎麦切り包丁を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "houchou", label: "蕎麦切り包丁を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "houchou" }, volume: 0.6 },
        { type: "subtitle", text: "打ち台の粉に、手形が、内側から、浮き出る。", duration: 5 },
        { type: "objective", text: "茹で釜を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yudegama", label: "茹で釜を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yudegama" }, volume: 0.6 },
        { type: "subtitle", text: "伸ばした生地が、あなたの顔の形に、伸びている。", duration: 5 },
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
        { type: "subtitle", text: "生地を伸ばす。延べ棒の下で、生地が、どく、どく、と、脈打つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "soba-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "厨房の奥、粉にまみれた白い人影が、延べ棒のように、細く、長く、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "soba-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "soba-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "soba-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "打ち台の生地が、一斉に、人の形に、膨れ上がる。白い手が、麺のように、絡みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "soba-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "soba-hito2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "厨房の裏口が、粉で、固められたように、開かない。茹で釜の蓋が、ずれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "soba-hito2", visible: true },
        { type: "move", target: "soba-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "soba-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soba-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soba-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蕎麦打ちの一夜",
          text: "「のびない うちに」\n翌朝、茹で釜の底から、まっ白な、人の手が、見つかった。",
        },
      ],
    })),
  ],
};
