import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社務所のお守りの授与」の演出データ。
 * interact 連鎖、zone 発火、人影 miko / miko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shamusho-omamori-q8br",
  title: "社務所のお守りの授与",
  intro: [
    "夜の神社の社務所。",
    "遠くで、風鈴に似た鈴の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の神社。社務所で、お守りの数を、確認する。", duration: 5 },
        { type: "objective", text: "授与所を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "juyo", label: "授与所を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "juyo" }, volume: 0.6 },
        { type: "subtitle", text: "お守りの袋に、あなたの名前。「厄災守」。開けると、中は、空。", duration: 5 },
        { type: "objective", text: "お守りの棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "omamori", label: "お守りの棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "omamori" }, volume: 0.6 },
        { type: "subtitle", text: "棚の「交通安全」が、全て「身代わり」に、変わっている。数が、一つ、足りない。", duration: 5 },
        { type: "objective", text: "絵馬を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ema2", label: "絵馬を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ema2" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬に、あなたの字で、「たすけて」。まだ、書いていない、願い事。", duration: 5 },
        { type: "objective", text: "おみくじ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mikuji", label: "おみくじ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "mikuji" }, volume: 0.6 },
        { type: "subtitle", text: "おみくじを引く。「凶　待ち人　後ろに　あり」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "授与所の窓が、からりと、開く。誰も、いない。小さな鈴が、揺れている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "授与所の窓に、白衣の巫女。顔が、のっぺりと、白い。あなたに、お守りを、静かに、差し出す。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "miko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "miko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "miko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのお守りの袋が、裂ける。中から、髪の毛と、爪が、溢れ出す。巫女が、窓を越えて、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "miko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "miko2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "社務所の戸が、全て、閉まる。鈴の音が、背後で、ゆっくり、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "miko2", visible: true },
        { type: "move", target: "miko2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "miko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "miko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社務所のお守りの授与",
          text: "「ご利益、ございます」\n翌朝、社務所の授与所に、新しいお守りが、置かれていた。中には、あなたの、爪が入っていた。",
        },
      ],
    })),
  ],
};
