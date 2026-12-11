import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃業した温泉の脱衣所」の演出データ。
 * interact 連鎖、zone 発火、人影 nyuuyokukyaku / nyuuyokukyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-yukemuri-3rjr",
  title: "廃業した温泉の脱衣所",
  intro: [
    "廃業した温泉旅館の脱衣所。",
    "遠くで、水の滴る音。",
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
        { type: "subtitle", text: "廃業した温泉旅館。脱衣所の忘れ物を、回収する。", duration: 5 },
        { type: "objective", text: "脱衣かごを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago3", label: "脱衣かごを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kago3" }, volume: 0.6 },
        { type: "subtitle", text: "脱衣かごに、衣類。全て、ぐっしょり、濡れている。持ち主の名札は、あなたの名字。", duration: 5 },
        { type: "objective", text: "体重計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "taijuu2", label: "体重計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "taijuu2" }, volume: 0.6 },
        { type: "subtitle", text: "体重計の針が、揺れる。誰も、乗っていない。針は、あなたの体重。", duration: 5 },
        { type: "objective", text: "番台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bandai", label: "番台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bandai" }, volume: 0.6 },
        { type: "subtitle", text: "番台の帳面。今夜の入浴客。名前の欄は、全て、あなたの名前。", duration: 5 },
        { type: "objective", text: "暖簾を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "noren", label: "暖簾を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "noren" }, volume: 0.6 },
        { type: "subtitle", text: "暖簾の向こうの湯けむりに、人影。湯船の縁に、並んで、座っている。", duration: 5 },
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
        { type: "subtitle", text: "浴場の奥から、湯の流れる音。誰も入っていない、はず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nyuuyokukyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暖簾の下から、足が、見える。濡れた足跡が、脱衣所に、向かって、次々と、続いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nyuuyokukyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nyuuyokukyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nyuuyokukyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暖簾が、全て、めくれる。湯けむりの中から、無数の湯上がりの人影が、のっぺらぼうの顔で、あなたに、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nyuuyokukyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nyuuyokukyaku2", visible: false },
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
        { type: "lights", group: "on", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "浴場の湯の音が、止まる。静寂の中、濡れた足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "on", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nyuuyokukyaku2", visible: true },
        { type: "move", target: "nyuuyokukyaku2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nyuuyokukyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyuuyokukyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyuuyokukyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃業した温泉の脱衣所",
          text: "「いいお湯、ですよ」\n翌朝、廃業した温泉の脱衣所に、新しい脱衣かご。中には、あなたの衣類。浴場の湯船は、満ちたままだった。",
        },
      ],
    })),
  ],
};
