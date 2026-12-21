import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漁協の早朝の競り場」の演出データ。
 * 札 fuda9 → koori3 → hakari7 → hannyu の interact 連鎖、zone 発火の氷の軋み、人影 ryoushi / ryoushi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gyokyo-seriba-7pzn",
  title: "漁協の早朝の競り場",
  intro: [
    "夜明け前の競り場。",
    "冷蔵の唸りと、遠くの波音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.09, 0.1], density: 0.035 },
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
        { type: "subtitle", text: "夜明け前の競り場。水揚げ札を並べる。", duration: 5 },
        { type: "objective", text: "水揚げ札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuda9", label: "水揚げ札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda9" }, volume: 0.6 },
        { type: "subtitle", text: "札の数字が、ひとつ、減っている。残り札の最後は、あなたの名前の、判。", duration: 5 },
        { type: "objective", text: "氷のケースを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "koori3", label: "氷のケースを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "koori3" }, volume: 0.6 },
        { type: "subtitle", text: "氷の下の魚、全ての目が、こちらを追う。口が、一斉に、開く。", duration: 5 },
        { type: "objective", text: "秤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hakari7", label: "秤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hakari7" }, volume: 0.6 },
        { type: "subtitle", text: "秤が、ひとりでに、針を振る。載っているのは、重さ六十キロ。人の、重さ。", duration: 5 },
        { type: "objective", text: "搬入口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hannyu", label: "搬入口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hannyu" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の岸壁に、漁船が、一隻ずつ、着く。どの船にも、灯りが、ない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "競り場の全ての氷が、軋んで鳴る。濡れた足音が、床を、這う。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryoushi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "搬入口の暗がりに、合羽姿の漁師。濡れた手で、一匹ずつ、魚の数を、数えている。顔は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryoushi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryoushi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryoushi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "搬入口のシャッターが開き、水の滴る合羽が、氷の上を、滑るように、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryoushi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryoushi2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャッターの向こうから、水の滴る音が、数を、数える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryoushi2", visible: true },
        { type: "move", target: "ryoushi2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryoushi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoushi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoushi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漁協の早朝の競り場",
          text: "「あと一」\n翌朝の競りで、一番の値がついたのは、氷詰めの木箱だった。札には、あなたの名前が、墨で書かれていた。",
        },
      ],
    })),
  ],
};
