import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「式場のブライダルサロン」の演出データ。
 * interact 連鎖、zone 発火、人影 hanayome / hanayome2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "buraidaru-sasou-xiji",
  title: "式場のブライダルサロン",
  intro: [
    "閉店後のブライダルサロン。",
    "遠くで、時計の針の音。",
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
        { type: "subtitle", text: "閉店後のブライダルサロン。ドレスを、片付ける。", duration: 5 },
        { type: "objective", text: "ドレスの列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "doresu", label: "ドレスの列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "doresu" }, volume: 0.6 },
        { type: "subtitle", text: "予約台帳の今夜。「ご試着　あなた様　二十三時。お一人様」。署名は、あなた。", duration: 5 },
        { type: "objective", text: "試着室を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shichaku", label: "試着室を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shichaku" }, volume: 0.6 },
        { type: "subtitle", text: "ドレスの列の一着だけ、あなたの体型。袖口に、乾いた、血の染み。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagami10", label: "鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagami10" }, volume: 0.6 },
        { type: "subtitle", text: "試着室のカーテンの下の、白い裾。ゆっくり、中へ、引っ込んでいく。", duration: 5 },
        { type: "objective", text: "予約台帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yoyaku", label: "予約台帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "yoyaku" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映るサロン。あなたの隣に、ベールの人影が、並んでいる。", duration: 5 },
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
        { type: "subtitle", text: "サロンのBGMが、勝手に、ウェディングマーチを、奏で始める。音が、歪む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hanayome", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "試着室の前に、花嫁。ベールの下の顔は、見えない。ドレスの裾が、床に、黒く、濡れて、広がっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hanayome", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hanayome", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hanayome2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "試着室のカーテンが、全て、同時に、開く。無数の花嫁が、ベールを上げ、あなたの顔で、微笑んだ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hanayome2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hanayome2", visible: false },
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
        { type: "lights", group: "bd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ウェディングマーチが、止む。足音が、バージンロードのように、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hanayome2", visible: true },
        { type: "move", target: "hanayome2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hanayome2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanayome2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hanayome2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "式場のブライダルサロン",
          text: "「やっと、お揃いね」\n翌朝、サロンの試着室に、あなたの服が、畳まれて残されていた。一番新しいドレスの、サイズ札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
