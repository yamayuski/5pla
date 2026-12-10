import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴルフ練習場の打席」の演出データ。
 * メーター meter → feeder → net → rack の interact 連鎖、zone 発火の消灯、人影 golfer / shadow2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "golf-uchippa-7e5l",
  title: "ゴルフ練習場の打席",
  intro: [
    "夜の打ちっぱなし。",
    "遠くで、球を打つ音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.06, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "深夜の打席棟。ネットの破れを、点検して回る。", duration: 5 },
        { type: "objective", text: "メーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meter", label: "メーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meter" }, volume: 0.6 },
        { type: "subtitle", text: "球数メーターが、ひとりでに、減っていく。計上の名前は、昨日までの、利用者。", duration: 5 },
        { type: "objective", text: "ボール機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "feeder", label: "ボール機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "feeder" }, volume: 0.6 },
        { type: "subtitle", text: "ボール機から、球が、止まらない。全部の球に、小さな文字。「かえして」。", duration: 5 },
        { type: "objective", text: "ネットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "net", label: "ネットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "net" }, volume: 0.6 },
        { type: "subtitle", text: "ネットが、内側に、へこむ。誰かが、向こうから、押している。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rack", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "rack" }, volume: 0.6 },
        { type: "subtitle", text: "クラブ置きの全てのグリップが、湿っている。握った手の形のまま。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "夜間照明が、奥の打席から、順に、落ちる。球を打つ音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "golfer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隣の打席に、素振りする人影。スイングの音だけ、遅れて、届く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "golfer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "golfer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shadow2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ネットの向こうの暗闇から、白い球を抱えた人影が、フェンスを、すり抜ける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shadow2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shadow2", visible: false },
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
        { type: "lights", group: "dk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗闇から、球の着地する音が、足元に、連続する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shadow2", visible: true },
        { type: "move", target: "shadow2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shadow2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shadow2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shadow2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴルフ練習場の打席",
          text: "「ナイスショット」\n翌朝、練習場の芝に、白い球が、人の形に、並べられていた。中心に、あなたの帽子が、置かれていた。",
        },
      ],
    })),
  ],
};
