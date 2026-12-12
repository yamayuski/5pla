import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「七夕飾りの公民館」の演出データ。
 * interact 連鎖、zone 発火、人影 hoshi-h / hoshi-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tanabata-kouminkan-nl08",
  title: "七夕飾りの公民館",
  intro: [
    "七夕祭りの夜の公民館。",
    "笹の、さらさらという音。",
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
        { type: "subtitle", text: "七夕祭りの夜。公民館の短冊を、片づける。", duration: 5 },
        { type: "objective", text: "笹を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sasa", label: "笹を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sasa" }, volume: 0.6 },
        { type: "subtitle", text: "短冊の願い事が、変わっている。「あの人が、戻ってきませんように」。宛先は、あなた。", duration: 5 },
        { type: "objective", text: "短冊箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tanzaku", label: "短冊箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tanzaku" }, volume: 0.6 },
        { type: "subtitle", text: "短冊箱の中が、全て、同じ筆跡。書いたのは、あなたの、昔の字。", duration: 5 },
        { type: "objective", text: "折り鶴の山を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "orizuru", label: "折り鶴の山を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "orizuru" }, volume: 0.6 },
        { type: "subtitle", text: "折り鶴の山の中で、何かが、羽ばたく。一羽の鶴の目が、赤く、光っている。", duration: 5 },
        { type: "objective", text: "天の川の飾りを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "amanogawa", label: "天の川の飾りを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "amanogawa" }, volume: 0.6 },
        { type: "subtitle", text: "天の川の飾りが、一つずつ、地に落ちる。星が、床に、並んで、足元を、囲む。", duration: 5 },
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
        { type: "subtitle", text: "笹の葉が、さらさら、鳴る。窓は、閉まっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hoshi-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "笹の陰に、浴衣の人影。短冊を、一枚、握りしめ、あなたの背中に、向かって、何かを、書き足している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hoshi-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hoshi-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hoshi-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "笹の短冊が、一斉に、舞い上がる。浴衣の人影が、短冊の嵐の中で、あなたに、書き殴った一枚を、突きつける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hoshi-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hoshi-h2", visible: false },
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
        { type: "lights", group: "tn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "笹の影が、床に、伸び、出口を、囲む。短冊が、全て、あなたに、向いて、揺れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hoshi-h2", visible: true },
        { type: "move", target: "hoshi-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hoshi-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshi-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hoshi-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "七夕飾りの公民館",
          text: "「ねがい、かなった」\n翌朝、笹の一番高いところに、あなたの名前の短冊が、結ばれていた。願い事の欄は、空白だった。",
        },
      ],
    })),
  ],
};
