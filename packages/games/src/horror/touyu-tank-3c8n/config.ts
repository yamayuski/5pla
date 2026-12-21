import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯油タンクの残量」の演出データ。
 * interact 連鎖、zone 発火、人影 tank-hito / tank-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "touyu-tank-3c8n",
  title: "灯油タンクの残量",
  intro: [
    "夜の配送所。",
    "タンクが、ぼん、と、鳴った。",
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
        { type: "subtitle", text: "夜の配送所。タンクの残量を、点検する。", duration: 5 },
        { type: "objective", text: "タンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tank1", label: "タンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank1" }, volume: 0.6 },
        { type: "subtitle", text: "ゲージの針が、全て、満タン。空のはずの、タンクから、水の揺れる音。", duration: 5 },
        { type: "objective", text: "ゲージを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gauge", label: "ゲージを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gauge" }, volume: 0.6 },
        { type: "subtitle", text: "配送伝票の宛先が、全て、あなたの、住所。品名は、「人間一名」。", duration: 5 },
        { type: "objective", text: "配送伝票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denpyo", label: "配送伝票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが、ひとりでに、動き出す。吐出口から、ぽたり、ぽたり、と、髪の毛。", duration: 5 },
        { type: "objective", text: "ポンプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pump", label: "ポンプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの内側から、爪で、掻く、長い音。", duration: 5 },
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
        { type: "subtitle", text: "タンクの壁を、こん、こん、と、叩いてみる。こん、こん、と、返ってきた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tank-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "タンクの陰、全身が、ずぶ濡れの人影。髪から、透明な液体が、滴り続けている。匂いが、強くなる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tank-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tank-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tank-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのタンクが、内側から、ごんごんと、叩かれる。ハッチが開き、濡れた手が、無数に、溢れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tank-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tank-hito2", visible: false },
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
        { type: "lights", group: "ty", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "配送所の扉が、凍りついたように、動かない。灯油の匂いが、息を、できなくする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tank-hito2", visible: true },
        { type: "move", target: "tank-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tank-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tank-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tank-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯油タンクの残量",
          text: "「ひをつけて」\n翌朝、空のはずのタンクの底に、人影の形をした、焦げ跡が、残されていた。",
        },
      ],
    })),
  ],
};
