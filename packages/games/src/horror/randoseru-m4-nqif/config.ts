import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「通学路の黄色いランドセルカバー」の演出データ。
 * interact 連鎖、zone 発火、人影 rd-hito / rd-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "randoseru-m4-nqif",
  title: "通学路の黄色いランドセルカバー",
  intro: [
    "早朝の通学路。",
    "遠い子どもたちの声、風の音。",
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
        { type: "subtitle", text: "早朝の見守り当番。通学路の旗を、持って立つ。", duration: 5 },
        { type: "objective", text: "カーブミラーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mirror", label: "カーブミラーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mirror" }, volume: 0.6 },
        { type: "subtitle", text: "横断歩道の白線が、一本ずつ、消えていく。", duration: 5 },
        { type: "objective", text: "横断歩道を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oudan", label: "横断歩道を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "oudan" }, volume: 0.6 },
        { type: "subtitle", text: "旗が、風もないのに、ぱたぱた、振れる。", duration: 5 },
        { type: "objective", text: "黄色い旗を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hata", label: "黄色い旗を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "hata" }, volume: 0.6 },
        { type: "subtitle", text: "電柱の影が、小さな、人の形で、列に、並ぶ。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denchu", label: "電柱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "denchu" }, volume: 0.6 },
        { type: "subtitle", text: "子どもたちの声が、止まる。数えた人数は、あなたを、含めて、一人、足りない。", duration: 5 },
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
        { type: "subtitle", text: "カーブミラーの中。列の人数が、一人、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rd-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通学路の先、黄色いカバーの、小さな人影。背を向けて、立ち、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rd-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rd-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rd-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小さな人影が、くるりと、振り向く。顔は、空白。口だけ、裂けて、飛びつく。「いっしょに、行こ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rd-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rd-hito2", visible: false },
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
        { type: "lights", group: "rd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通学路の角が、霧で、塞がれる。街灯が、一つずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rd-hito2", visible: true },
        { type: "move", target: "rd-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rd-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rd-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rd-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "通学路の黄色いランドセルカバー",
          text: "「一人、足りない」\n翌朝、通学路の列の、最後尾に、黄色いカバー。持ち主は、あなた。顔は、空白。",
        },
      ],
    })),
  ],
};
