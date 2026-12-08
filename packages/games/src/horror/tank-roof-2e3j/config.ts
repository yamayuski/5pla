import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋上の貯水槽」の演出データ。
 * 点検蓋 hatch の interact、水槽 tank を見る look、人影 swimmer / rise、鉄扉 stair-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tank-roof-2e3j",
  title: "屋上の貯水槽",
  intro: [
    "マンションの屋上。風の音と、貯水槽の低い唸りだけ。",
    "点検蓋を開けて水位を確認する。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 10] },
  fog: { color: [0.04, 0.05, 0.08], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "管理会社の依頼で、屋上の貯水槽の水位を見に来た。", duration: 5 },
        { type: "objective", text: "貯水槽の点検蓋を開ける" },
      ],
    },
    {
      id: "open",
      when: { type: "interact", target: "hatch", label: "点検蓋を開ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hatch" }, volume: 0.7 },
        { type: "subtitle", text: "水面に夜空が映っている。星が一つだけ、ゆっくり動いている。", duration: 5 },
        { type: "objective", text: "水面をよく見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "watch",
      when: { type: "look", target: "tank", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["open"],
      actions: [
        { type: "subtitle", text: "星が、こちらに近づいてくる。星じゃない。目だ。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "drip",
      when: { type: "time", at: 110 },
      requires: ["open"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tank" }, volume: 0.7 },
        { type: "visible", target: "swimmer", visible: true },
        { type: "subtitle", text: "槽の縁に、濡れた手が掛かっている。", duration: 4 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "swim-gone",
      when: { type: "lookAway", target: "swimmer", minAngleDeg: 70 },
      requires: ["drip"],
      actions: [
        { type: "visible", target: "swimmer", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後で、水の滴る足音。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 175 },
      actions: [
        { type: "door", door: "stair-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "stair-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "roof", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "下の階から、蛇口をひねる音が一斉に聞こえた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "roof", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rise", visible: true },
        { type: "move", target: "rise", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rise", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rise" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rise" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋上の貯水槽",
          text: "翌朝、マンション全戸の水道水が、ほんの少しだけ生ぬるかった。\n水質検査の記録には、『人数　二』と書き換えられていた。",
        },
      ],
    })),
  ],
};
