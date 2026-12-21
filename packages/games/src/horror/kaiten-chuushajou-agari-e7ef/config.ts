import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「立体駐車場のパレット」の演出データ。
 * interact 連鎖、zone 発火、人影 chuusha-hito / chuusha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiten-chuushajou-agari-e7ef",
  title: "立体駐車場のパレット",
  intro: [
    "夜の立体駐車場。",
    "機械の唸り。",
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
        { type: "subtitle", text: "夜の立体駐車場。出庫を、受け付ける。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "panel", label: "操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "panel" }, volume: 0.6 },
        { type: "subtitle", text: "パレットが降りてきた。乗っているのは、ひとり、座席に座る人影。車は、ない。", duration: 5 },
        { type: "objective", text: "パレットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pallet", label: "パレットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pallet" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、全部、同じ番号。あなたの、車の、ナンバー。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagibako", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "監視モニターに、あなたの車。運転席に、人影。あなたは、ここに、いる。", duration: 5 },
        { type: "objective", text: "監視モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "monitor", label: "監視モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤の出庫ボタンが、勝手に、点滅。押していないのに、また、パレットが動く。", duration: 5 },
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
        { type: "subtitle", text: "機械の唸り。上階から、パレットが、下りてくる音。入庫は、ないはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chuusha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "パレットの影、運転席に、座ったままの人影。ハンドルを握って、前を、向いている。エンジン音は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chuusha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chuusha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chuusha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "警報が、鳴り響く。パレットが、降りてくる。運転席の人影が、こちらを、振り向く。ハンドルから、手が、離れない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chuusha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chuusha-hito2", visible: false },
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
        { type: "lights", group: "cj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "操作室の扉が、ロックされる。立体駐車場の全パレットが、一斉に、操作室の方へ、降りてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chuusha-hito2", visible: true },
        { type: "move", target: "chuusha-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chuusha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chuusha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chuusha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "立体駐車場のパレット",
          text: "「しゅっこ、おねがいします」\n翌朝、立体駐車場の最下層のパレットに、あなたの車が、停まっていた。運転席には、誰もいない。ただ、座面が、人の形に、湿っていた。",
        },
      ],
    })),
  ],
};
