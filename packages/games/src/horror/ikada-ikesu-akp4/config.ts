import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「養殖いかだの餌やり」の演出データ。
 * 餌箱 feed の interact、生簀 net-2/4 の look、人影 diver / standing、渡り板 gate。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ikada-ikesu-akp4",
  title: "養殖いかだの餌やり",
  intro: [
    "夜の湾に浮かぶ養殖いかだ。波の音。",
    "生簀に餌をやって、見回りをする。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.03, 0.04, 0.07], density: 0.02 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の湾に浮かぶ養殖いかだ。生簀の見回りと、夜の餌やり当番。", duration: 5 },
        { type: "objective", text: "餌をやる" },
      ],
    },
    {
      id: "feed",
      when: { type: "interact", target: "feed", label: "餌をまく", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "feed" }, volume: 0.6 },
        { type: "subtitle", text: "餌が水面に落ちる。……魚は寄ってこない。何か、もっと大きなものが、下を横切った。", duration: 5 },
        { type: "objective", text: "生簀を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "n1",
      when: { type: "look", target: "net-2", maxAngleDeg: 30, maxDistance: 10 },
      requires: ["feed"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "net-2" }, volume: 0.7 },
        { type: "subtitle", text: "魚影が、大きすぎる。人の形に、似ている。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "diver", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "生簀の縁に、ダイバーのような人影。ぽたり、ぽたりと、滴を落としている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "diver", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "diver", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "水音が、足元から這い上がってくる。", duration: 5 },
      ],
    },
    {
      id: "n2",
      when: { type: "look", target: "net-4", maxAngleDeg: 30, maxDistance: 12 },
      requires: ["feed"],
      actions: [
        { type: "subtitle", text: "四つ目の生簀の網が、内側から、押されている。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "raft", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 114 },
        { type: "subtitle", text: "渡り板が、潮で、外れた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "raft", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "standing", visible: true },
        { type: "move", target: "standing", to: [0, 0, 6], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "standing", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "standing" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "養殖いかだの餌やり",
          text: "「ごはん、ありがとう」\n翌朝、生簀の魚の数は、帳簿より一匹多かった。\n水揚げされたその一匹は、人の形をしていた。",
        },
      ],
    })),
  ],
};
