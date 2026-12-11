import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜の公園の水飲み場」の演出データ。
 * interact 連鎖、zone 発火、人影 onna5 / onna6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouen-suidou-994t",
  title: "夜の公園の水飲み場",
  intro: [
    "夜の公園の東屋。",
    "遠くで、ブランコの軋む音。",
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
        { type: "subtitle", text: "夜の公園。水飲み場を、巡回する。", duration: 5 },
        { type: "objective", text: "水飲み場を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mizunomi", label: "水飲み場を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mizunomi" }, volume: 0.6 },
        { type: "subtitle", text: "水飲み場の蛇口から、水ではなく、黒い髪が、一筋、垂れる。", duration: 5 },
        { type: "objective", text: "ブランコを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "buranko", label: "ブランコを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "buranko" }, volume: 0.6 },
        { type: "subtitle", text: "ブランコの鎖の音が、一漕ぎごとに、あなたの足音と、重なる。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bench7", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bench7" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの下に、濡れた足跡。座面に、手形が、二つ。", duration: 5 },
        { type: "objective", text: "公衆トイレの扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toire", label: "公衆トイレの扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "toire" }, volume: 0.6 },
        { type: "subtitle", text: "公衆トイレの扉が、内側から、ゆっくり、開閉を、繰り返す。", duration: 5 },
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
        { type: "subtitle", text: "風が、ぴたりと、止む。ブランコの鎖だけが、きい、と、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "onna5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブランコに、女。一漕ぎごとに、前に出て、顔だけ、こちらを向いて、後ろに、消える。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "onna5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "onna5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "onna6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "公園の全ての蛇口から、水が、噴き出す。無数の濡れた髪が、地面を、這って、足首に、絡みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "onna6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "onna6", visible: false },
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
        { type: "lights", group: "kp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水飲み場の水音の中から、鼻歌が、聞こえ始める。すぐ、背後で。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "onna6", visible: true },
        { type: "move", target: "onna6", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "onna6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onna6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "onna6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜の公園の水飲み場",
          text: "「お水、飲む？」\n翌朝、公園の水飲み場の蛇口は、閉まっていた。排水口の格子に、あなたのものらしい髪が、びっしり、絡みついていた。",
        },
      ],
    })),
  ],
};
