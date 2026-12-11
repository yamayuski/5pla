import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の襖の間」の演出データ。
 * interact 連鎖、zone 発火、人影 nakai / nakai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-fusuma-zbe7",
  title: "旅館の襖の間",
  intro: [
    "一人旅の旅館の客室。",
    "遠くで、廊下の板の軋み。",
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
        { type: "subtitle", text: "一人旅の旅館。通された部屋で、くつろぐ。", duration: 5 },
        { type: "objective", text: "布団を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "座卓に、お茶が二つ。一つは、湯気が、まだ立っている。", duration: 5 },
        { type: "objective", text: "座卓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zataku", label: "座卓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "zataku" }, volume: 0.6 },
        { type: "subtitle", text: "掛軸の絵が、昨日と、違う。描かれた人が、一人、こちらを向いた。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fusuma2", label: "襖を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "fusuma2" }, volume: 0.6 },
        { type: "subtitle", text: "襖を開けると、同じ部屋。座卓に、お茶が三つ。", duration: 5 },
        { type: "objective", text: "掛軸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kakejiku", label: "掛軸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "布団の膨らみが、ゆっくり、上下している。寝息が、あなたの呼吸と、ずれている。", duration: 5 },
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
        { type: "subtitle", text: "行灯が、一つ、消える。廊下を、畳を擦る、足袋の音が、通り過ぎる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nakai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "襖の隙間に、仲居の着物。正座したまま、襖が、細く開くたび、位置を、一つ、こちらへ、寄せている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nakai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nakai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nakai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての襖が、一斉に、開く。無数の同じ部屋と、その奥に、同じ正座の仲居が、無限に、並んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nakai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nakai2", visible: false },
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
        { type: "lights", group: "rf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "背後の襖が、すっと、開く。畳の上の足音が、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nakai2", visible: true },
        { type: "move", target: "nakai2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nakai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nakai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の襖の間",
          text: "「お布団、敷いておきました」\n翌朝、旅館の仲居が、布団を上げに来た。部屋には、誰もいなかった。三つ並んだ布団の、真ん中だけが、まだ、温かかった。",
        },
      ],
    })),
  ],
};
