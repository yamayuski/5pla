import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「共同浴場の脱衣籠」の演出データ。
 * interact 連鎖、zone 発火、人影 ot-hito / ot-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-datsui-zc-ysxl",
  title: "共同浴場の脱衣籠",
  intro: [
    "山間の夜。",
    "水の滴り、遠い湯音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "夜の共同浴場で、湯上がりの支度をする。", duration: 5 },
        { type: "objective", text: "脱衣籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "脱衣籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、誰も乗っていないのに、振れる。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "taijuu", label: "体重計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "taijuu" }, volume: 0.6 },
        { type: "subtitle", text: "扇風機が、止まっているのに、風を感じる。", duration: 5 },
        { type: "objective", text: "扇風機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senpuuki", label: "扇風機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "senpuuki" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に、手形。内側から。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagami", label: "鏡を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "浴室の戸が、少しだけ、開き、また、閉まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "脱衣籠。さっきまで空だった五つに、畳まれた服。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ot-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "曇った鏡の前、湯気の向こう。濡れた髪の人影が、じっと、鏡の中を、覗いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ot-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ot-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ot-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡が割れ、湯気の中から濡れた腕が伸びる。「次、あなたの番」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ot-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ot-hito2", visible: false },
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
        { type: "lights", group: "ot", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出入口の戸が、湯気で、重く、閉まる。脱衣所の灯が、半分、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ot", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ot-hito2", visible: true },
        { type: "move", target: "ot-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ot-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ot-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ot-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "共同浴場の脱衣籠",
          text: "「ごゆっくり」\n翌朝、番頭が、脱衣籠に、あなたの服を見つける。六つ目の籠は、ずっと、濡れていた。",
        },
      ],
    })),
  ],
};
