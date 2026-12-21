import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「博物館の骨格標本」の演出データ。
 * interact 連鎖、zone 発火、人影 gakugei / gakugei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakubutsukan-kyouryuu-sav1",
  title: "博物館の骨格標本",
  intro: [
    "閉館後の博物館。",
    "遠くで、骨の鳴る音。",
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
        { type: "subtitle", text: "閉館後の自然史博物館。恐竜の展示室を、巡回する。", duration: 5 },
        { type: "objective", text: "恐竜の化石を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyoryu", label: "恐竜の化石を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kyoryu" }, volume: 0.6 },
        { type: "subtitle", text: "化石の指が、前回より、こちらに、傾いている。一本、新しい骨が、増えた。", duration: 5 },
        { type: "objective", text: "琥珀の展示ケースを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "case3", label: "琥珀の展示ケースを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "case3" }, volume: 0.6 },
        { type: "subtitle", text: "琥珀の中の虫が、あなたの方へ、触角を、動かす。", duration: 5 },
        { type: "objective", text: "解説パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel2", label: "解説パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "panel2" }, volume: 0.6 },
        { type: "subtitle", text: "解説パネルの文字が、変わる。「ヒト、肉食。夜行性」。", duration: 5 },
        { type: "objective", text: "順路ロープを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rope", label: "順路ロープを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "順路ロープが、全て、外れる。恐竜の足元へ、道が、開く。", duration: 5 },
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
        { type: "subtitle", text: "化石の顎が、かたり、と、小さく、鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gakugei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示室の奥に、白衣の学芸員。化石の指を、慈しむように、撫で、なにかを、囁いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gakugei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gakugei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gakugei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "恐竜の化石が、骨を鳴らして、一斉に、立ち上がる。学芸員が、標本の名札を、あなたの胸に、貼りに来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gakugei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gakugei2", visible: false },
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
        { type: "subtitle", text: "展示室の扉が、骨のシャッターで、塞がれる。恐竜の影が、天井を、覆う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gakugei2", visible: true },
        { type: "move", target: "gakugei2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gakugei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakugei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gakugei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "博物館の骨格標本",
          text: "「新しい、標本です」\n翌朝、恐竜展示室に、人間の骨格標本が、一体、加わっていた。",
        },
      ],
    })),
  ],
};
