import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「団地の検針員」の演出データ。
 * メーター meter → box-door → mailbox → stair の interact 連鎖、zone 発火の水音、人影 tenant / self、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenshin-danchi-75md",
  title: "団地の検針員",
  intro: [
    "深夜の団地。",
    "遠くの水道管が、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.6], lookAt: [0, 1.3, 7] },
  fog: { color: [0.04, 0.05, 0.05], density: 0.016 },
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
        { type: "subtitle", text: "深夜の団地の廊下。メーターボックスを開けて、数字を、写す。", duration: 5 },
        { type: "objective", text: "メーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meter", label: "メーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meter" }, volume: 0.6 },
        { type: "subtitle", text: "水道メーターの、数字。昨日より、ちょうど、あなたの歩数ぶん、増えている。", duration: 5 },
        { type: "objective", text: "扉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "box-door", label: "扉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "box-door" }, volume: 0.6 },
        { type: "subtitle", text: "次のボックス。メーターは、全部、回っている。誰も、水を、使っていないのに。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mailbox", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "mailbox" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの中に、検針票。今夜の検針員の欄に、あなたの名前と、「帰宅せず」。", duration: 5 },
        { type: "objective", text: "階段を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stair", label: "階段を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "stair" }, volume: 0.6 },
        { type: "subtitle", text: "階段の上の、四階の表示が、全部、「在宅」に、変わった。扉の向こうで、水の音が、揃う。", duration: 5 },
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
        { type: "subtitle", text: "全部の部屋の、水が、同時に、流れる音。廊下が、濡れてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenant", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たりに、パジャマの人影。背を向けて、じっと、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tenant", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tenant", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "self", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "階段の上から、検針票を持った人影が、降りてくる。あなたと、同じ制服。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "self", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "self", visible: false },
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
        { type: "lights", group: "hall", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の灯りが、一つずつ、奥から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "self", visible: true },
        { type: "move", target: "self", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "self", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "self" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 324 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "self" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "団地の検針員",
          text: "「検針完了」\n翌朝、団地の水道使用量は、一晩で、一年分に達していた。検針員の制服が、濡れたまま、四階のメーターボックスに、畳まれていた。",
        },
      ],
    })),
  ],
};
