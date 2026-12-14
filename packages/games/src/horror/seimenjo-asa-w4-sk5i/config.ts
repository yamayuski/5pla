import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製麺所の暖簾の奥」の演出データ。
 * interact 連鎖、zone 発火、人影 sm-hito / sm-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seimenjo-asa-w4-sk5i",
  title: "製麺所の暖簾の奥",
  intro: [
    "早朝の製麺所。",
    "製麺機の、規則正しい音。",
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
        { type: "subtitle", text: "早朝四時、製麺所。機械を、回し始める。", duration: 5 },
        { type: "objective", text: "製麺機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seimen", label: "製麺機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "seimen" }, volume: 0.6 },
        { type: "subtitle", text: "麺の束に、黒い髪が、混ざっている。引くと、根元が、重い。", duration: 5 },
        { type: "objective", text: "茹で釜を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yudegama", label: "茹で釜を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yudegama" }, volume: 0.6 },
        { type: "subtitle", text: "茹で釜の湯が、沸いていないのに、泡立つ。底から、ぼこ、ぼこ、と。", duration: 5 },
        { type: "objective", text: "打ち台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uchidai", label: "打ち台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "uchidai" }, volume: 0.6 },
        { type: "subtitle", text: "打ち台の生地に、顔の跡。指で、押したら、押し返された。", duration: 5 },
        { type: "objective", text: "冷蔵庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reizou", label: "冷蔵庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "reizou" }, volume: 0.6 },
        { type: "subtitle", text: "冷蔵庫の中から、麺をすする、音。長く、長く、いつまでも。", duration: 5 },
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
        { type: "subtitle", text: "麺が、止まらない。切断の刃が、動いているのに、麺は、続いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sm-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗がりの奥、白い作業着の人影。麺を、ずっと、引いている。腕が、異様に、長い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sm-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sm-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗がりから、麺が、一斉に、伸びてくる。あなたの手足に、巻きつく。引かれる先に、口。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sm-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sm-hito2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "搬入口の鉄扉に、麺が、幾重にも、絡みつく。機械の音が、あなたの名を、呼び始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sm-hito2", visible: true },
        { type: "move", target: "sm-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sm-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sm-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製麺所の暖簾の奥",
          text: "「のびる、のびる、あなたが、のびる」\n翌朝、製麺機の先に、白く、細長い、人の形が、乾いていた。長さは、三メートル。",
        },
      ],
    })),
  ],
};
