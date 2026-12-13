import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「紙漉き場の簀の桁」の演出データ。
 * interact 連鎖、zone 発火、人影 kami-hito / kami-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kamisuki-ba-nagare-nbto",
  title: "紙漉き場の簀の桁",
  intro: [
    "寒の紙漉き場。",
    "水の音。",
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
        { type: "subtitle", text: "寒の紙漉き場。夜通し、漉く。", duration: 5 },
        { type: "objective", text: "漉き舟を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sukibune", label: "漉き舟を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sukibune" }, volume: 0.6 },
        { type: "subtitle", text: "乾いた紙に、透かし。さっきの顔とは、違う顔。数えると、三枚目。", duration: 5 },
        { type: "objective", text: "簀桁を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sukeda", label: "簀桁を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sukeda" }, volume: 0.6 },
        { type: "subtitle", text: "漉き舟の水面に、顔が、映る。あなたの顔ではない。", duration: 5 },
        { type: "objective", text: "干し板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hoshi", label: "干し板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hoshi" }, volume: 0.6 },
        { type: "subtitle", text: "干し板の紙が、一枚、足りない。剥がれた跡が、人の形。", duration: 5 },
        { type: "objective", text: "乾燥釜を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kansou", label: "乾燥釜を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kansou" }, volume: 0.6 },
        { type: "subtitle", text: "乾燥釜の中で、紙の束が、息のように、ふくらむ。", duration: 5 },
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
        { type: "subtitle", text: "簀桁を、引き上げると、紙の中に、薄い輪郭が、あった。人の顔の。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kami-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "干し板の紙の列の陰に、白い人影。紙のように、薄い。向こうの壁が、透けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kami-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kami-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kami-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "干し板の紙が、一斉に、剥がれて、舞う。紙に透けた顔が、すべて、あなたに、貼りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kami-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kami-hito2", visible: false },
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
        { type: "lights", group: "kmn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "工房の戸が、水気で、固まる。紙の山が、崩れ、薄い手が、何十枚も、重なって、這ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kmn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kami-hito2", visible: true },
        { type: "move", target: "kami-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kami-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kami-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kami-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "紙漉き場の簀の桁",
          text: "「すいて、すいて」\n翌朝、漉き舟の紙には、あなたの顔の透かしが、入っていた。それは、笑って、いなかった。",
        },
      ],
    })),
  ],
};
