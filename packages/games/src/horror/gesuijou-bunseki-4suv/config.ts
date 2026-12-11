import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「下水処理場の水質検査室」の演出データ。
 * 試験管 shiken → kenbikyou2 → ryuuryou → pump3 の interact 連鎖、zone 発火の排水音、人影 sagyouin / mizu-onna、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gesuijou-bunseki-4suv",
  title: "下水処理場の水質検査室",
  intro: [
    "夜間の下水処理場。",
    "遠くで、ポンプの低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.05, 0.035], density: 0.04 },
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
        { type: "subtitle", text: "夜間の下水処理場。水質検査の試料を、採る。", duration: 5 },
        { type: "objective", text: "試験管を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shiken", label: "試験管を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shiken" }, volume: 0.6 },
        { type: "subtitle", text: "試験管の水が、あなたに、囁く。聞き取れる言葉は、「流して」。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kenbikyou2", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenbikyou2" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡の視野に、無数の、小さな顔。全員、こちらを、見ている。", duration: 5 },
        { type: "objective", text: "流量計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ryuuryou", label: "流量計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ryuuryou" }, volume: 0.6 },
        { type: "subtitle", text: "流量計の針が、逆流している。出口から入口へ、何かが、戻ってきている。", duration: 5 },
        { type: "objective", text: "ポンプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pump3", label: "ポンプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "pump3" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが、ひとりでに、動き出す。排水口が、ごぼごぼと、音を立てる。", duration: 5 },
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
        { type: "subtitle", text: "検査室の全ての排水口が、一斉に、ごぼごぼと、鳴る。水位が、床に、上がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyouin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の向こうの沈殿槽の縁に、作業員が立つ。足元から水が、盛り上がり、人の形で、彼を支えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyouin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyouin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizu-onna", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "床の排水口から、泥水に濡れた腕が、無数に伸びる。腕に引かれ、全身ずぶ濡れの女が、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizu-onna", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizu-onna", visible: false },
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
        { type: "lights", group: "gb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "排水口から、水を引きずる足音が、這い上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizu-onna", visible: true },
        { type: "move", target: "mizu-onna", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizu-onna", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu-onna" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu-onna" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "下水処理場の水質検査室",
          text: "「流して」\n翌朝、処理場の検査記録は、全て、正常だった。サンプルの一つに、あなたの髪が、混ざっていた。",
        },
      ],
    })),
  ],
};
