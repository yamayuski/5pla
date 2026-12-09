import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「桑の葉を食む音」の演出データ。
 * 棚 rack-1〜3 の look、掲示 tier の差し替え、入口 exit-door、人影 weaver。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiko-shitsu-9sj0",
  title: "桑の葉を食む音",
  intro: [
    "古い蚕室。夜の見回りで、棚の桑葉を点検する。",
    "ここは音を立ててはいけない。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "古い蚕室。雨のような、細かい音が絶え間なく聞こえる。", duration: 5 },
        { type: "objective", text: "蚕棚を数える" },
      ],
    },
    {
      id: "r1",
      when: { type: "look", target: "rack-2", maxAngleDeg: 35, maxDistance: 9 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rack-2" }, volume: 0.5 },
        { type: "subtitle", text: "棚の段を数える。五段。……もう一度数えると、六段ある。", duration: 5 },
        { type: "visible", target: "tier", visible: false },
        { type: "visible", target: "tier2", visible: true },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "r2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack-1" }, volume: 0.6 },
        { type: "subtitle", text: "音が止んだ。蚕室に、何かの『聞き耳』が満ちる。", duration: 5 },
        { type: "drone", level: 0.1 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "r3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "音が再開した。さっきより、背後に近い。", duration: 5 },
        { type: "flicker", duration: 0.5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 180 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "暗闇の中、食む音が、あなたの足元から聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "weaver",
      when: { type: "after", trigger: "lock", delay: 6 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "weaver", visible: true },
        { type: "move", target: "weaver", to: [0, 0, 6.6], duration: 5 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "weaver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "weaver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "weaver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "桑の葉を食む音",
          text: "「静かに。……繭になるまで」\n翌朝、蚕室の棚の一番下の段に、人の背丈ほどの白い繭が置かれていた。\nまだ、内側から微かに音がしている。",
        },
      ],
    })),
  ],
};
