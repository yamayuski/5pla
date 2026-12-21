import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給水塔の保守点検」の演出データ。
 * interact 連鎖、zone 発火、人影 mizuonna / mizuonna2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyusui-tou-ten-067t",
  title: "給水塔の保守点検",
  intro: [
    "団地の給水塔の機械室。",
    "遠くで、水の流れる音。",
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
        { type: "subtitle", text: "団地の給水塔。タンクの水位を、確認する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計は満水。なのに、水音は、増え続ける。誰かが、注いでいる。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bar2", label: "バルブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "bar2" }, volume: 0.6 },
        { type: "subtitle", text: "バルブが、勝手に、全開。団地の蛇口から、黒い髪が、出てくる音。", duration: 5 },
        { type: "objective", text: "点検口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenkenguchi", label: "点検口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tenkenguchi" }, volume: 0.6 },
        { type: "subtitle", text: "点検口の縁に、濡れた手形。内側から、外へ、這い出した跡。", duration: 5 },
        { type: "objective", text: "作業日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "作業日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の前任者の署名。「タンクの底に、まだ、住んでいる」。", duration: 5 },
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
        { type: "subtitle", text: "頭上のタンクの水が、波打つ音。どこかで、ごぽ、と泡の音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mizuonna", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "タンクの点検口の縁に、濡れた髪の女が、座っている。足から、水が、止めどなく、滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mizuonna", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mizuonna", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizuonna2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "天井のハッチが、破れる。大量の水と共に、長い髪の女が、顔を、あなたの目の前に、突き出した。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizuonna2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizuonna2", visible: false },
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
        { type: "lights", group: "ks2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "天井から、水が、一筋、二筋、落ち始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ks2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizuonna2", visible: true },
        { type: "move", target: "mizuonna2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizuonna2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuonna2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuonna2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給水塔の保守点検",
          text: "「のどが、渇いたの」\n翌朝、団地の全ての蛇口から、長い髪が、一本ずつ、出てきた。給水塔の点検記録の担当者は、行方不明のままである。",
        },
      ],
    })),
  ],
};
