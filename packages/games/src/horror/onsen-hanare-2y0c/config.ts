import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「離れの露天風呂の脱衣小屋」の演出データ。
 * 脱衣かご datsui → kashikiri → kagami6 → roten の interact 連鎖、zone 発火の湯気、人影 yuage / yuage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-hanare-2y0c",
  title: "離れの露天風呂の脱衣小屋",
  intro: [
    "温泉旅館の離れ。",
    "遠くで、湯の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.055, 0.05], density: 0.04 },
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
        { type: "subtitle", text: "温泉旅館の離れ。貸切の露天風呂の、脱衣小屋。", duration: 5 },
        { type: "objective", text: "脱衣かごを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "datsui", label: "脱衣かごを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "datsui" }, volume: 0.6 },
        { type: "subtitle", text: "かごの浴衣が、二枚。一枚は、あなた。もう一枚は、まだ、湯気が、立っている。", duration: 5 },
        { type: "objective", text: "貸切の札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kashikiri", label: "貸切の札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kashikiri" }, volume: 0.6 },
        { type: "subtitle", text: "札の使用時間。「四十五分」が、「四十五年」に書き換わる。墨は、湿っている。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagami6", label: "鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kagami6" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の湯気の中に、後ろで、誰かが、髪を、拭いている。振り向いても、誰もいない。", duration: 5 },
        { type: "objective", text: "露天の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "roten", label: "露天の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "roten" }, volume: 0.6 },
        { type: "subtitle", text: "露天の戸が、内側から、叩かれる。叩く音の合間に、お湯の滴る音。", duration: 5 },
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
        { type: "subtitle", text: "小屋の外の風呂の、水音が、止まる。湯気が、床を這い、足首を、包む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "露天へ続く戸の、すりガラスに、人影。肩まで、湯に浸かって、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "露天の戸が、すっと開き、湯気の中から、浴衣の人影が、立ち上がる。濡れた髪が、顔を、全て、覆っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuage2", visible: false },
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
        { type: "lights", group: "oh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "露天の戸のすりガラスに、人影が、立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "oh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuage2", visible: true },
        { type: "move", target: "yuage2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "離れの露天風呂の脱衣小屋",
          text: "「おあがりやす」\n翌朝、貸切の札は、一晩中、使用中のままだった。脱衣かごの浴衣は、湿っていて、名札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
