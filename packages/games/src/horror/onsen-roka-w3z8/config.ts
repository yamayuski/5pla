import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の廊下、貸切風呂の札」の演出データ。
 * 札 fuda → shoji → yu → cho の interact 連鎖、zone 発火の湿気演出、人影 okami / yuuki、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-roka-w3z8",
  title: "旅館の廊下、貸切風呂の札",
  intro: [
    "古い温泉旅館。",
    "遠くで、湯の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "夜更けの旅館。貸切風呂の札を、全部、「空き」に戻して寝る。", duration: 5 },
        { type: "objective", text: "札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuda", label: "札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "札が、全て「使用中」。名札欄には、宿帳と同じ、あなたの名前。", duration: 5 },
        { type: "objective", text: "障子戸を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shoji", label: "障子戸を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shoji" }, volume: 0.6 },
        { type: "subtitle", text: "障子の向こうで、湯を、かける音。影は、座ったまま、あなたの方を、向いている。", duration: 5 },
        { type: "objective", text: "湯気の窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yu", label: "湯気の窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yu" }, volume: 0.6 },
        { type: "subtitle", text: "曇った窓に、指で、書かれた字。「あがらない」。内側から。", duration: 5 },
        { type: "objective", text: "帳場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "cho", label: "帳場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cho" }, volume: 0.6 },
        { type: "subtitle", text: "帳場の宿帳。今夜の宿泊は、一名。その隣に、「入浴中　一名」。毎晩、同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の灯りが、湯気で、白く、にじむ。壁が、濡れていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "okami", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の角に、女将。深く頭を下げたまま、動かない。髪から、湯が、滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "okami", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "okami", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuuki", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯気の中から、浴衣の人影。濡れた足跡だけが、先に、廊下を進んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuuki", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuuki", visible: false },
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
        { type: "lights", group: "ryo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床下から、湯の湧く音が、満ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ryo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuuki", visible: true },
        { type: "move", target: "yuuki", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuuki", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuuki" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuuki" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の廊下、貸切風呂の札",
          text: "「ご宿泊ありがとうございました」\n翌朝、貸切風呂の札は、全て「使用中」のままだった。湯船の底に、あなたの浴衣の帯が、沈んでいた。",
        },
      ],
    })),
  ],
};
