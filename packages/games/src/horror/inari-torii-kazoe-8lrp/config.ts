import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「千本鳥居を数える」の演出データ。
 * interact 連鎖、zone 発火、人影 kitsunemen / kitsunemen2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "inari-torii-kazoe-8lrp",
  title: "千本鳥居を数える",
  intro: [
    "夕暮れの稲荷の参道。",
    "風に、鈴が鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夕闇の稲荷の参道。鳥居を、数えながら進む。", duration: 5 },
        { type: "objective", text: "鳥居を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "torii4", label: "鳥居を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "torii4" }, volume: 0.6 },
        { type: "subtitle", text: "鳥居の数が、一本、増えている。足元の影が、鳥居の数だけ、伸びている。", duration: 5 },
        { type: "objective", text: "狐の石像を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kitsune", label: "狐の石像を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kitsune" }, volume: 0.6 },
        { type: "subtitle", text: "狐の石像が、こちらを向いている。さっきは、背を向けていた。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱の中から、小銭を数える音。自分の声と、同じ調子で。", duration: 5 },
        { type: "objective", text: "絵馬掛けを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ema", label: "絵馬掛けを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ema" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬の願い事が、全て同じ。「あの人を、連れてきて」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "数えた数が、わからなくなる。声に出した数より、一つ、多く聞こえた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kitsunemen", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鳥居の陰に、狐面の人影。あなたが数える声に、合わせて、口を、動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kitsunemen", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kitsunemen", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kitsunemen2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての鳥居の間から、狐面が、一斉に覗く。数え終わったはずの数を、囁きながら。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kitsunemen2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kitsunemen2", visible: false },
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
        { type: "lights", group: "in", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鳥居の列が、後ろから、一本ずつ、閉じていく。来た道が、塞がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "in", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kitsunemen2", visible: true },
        { type: "move", target: "kitsunemen2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kitsunemen2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kitsunemen2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kitsunemen2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "千本鳥居を数える",
          text: "「いち、に、さん」\n翌朝、参道の鳥居は、一本、増えていた。新しい鳥居の柱に、あなたの背丈の傷が、刻まれていた。",
        },
      ],
    })),
  ],
};
