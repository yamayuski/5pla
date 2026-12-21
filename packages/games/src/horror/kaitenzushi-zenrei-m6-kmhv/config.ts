import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回転寿司の流れてくるもの」の演出データ。
 * interact 連鎖、zone 発火、人影 kz-hito / kz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaitenzushi-zenrei-m6-kmhv",
  title: "回転寿司の流れてくるもの",
  intro: [
    "閉店後の回転寿司。",
    "レーンの、回る、音。",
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
        { type: "subtitle", text: "閉店後の回転寿司。レーンの掃除をしている。", duration: 5 },
        { type: "objective", text: "レーンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lane", label: "レーンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lane" }, volume: 0.6 },
        { type: "subtitle", text: "皿のネタ。透きとおった、白い、小さな、爪。一枚。また、一枚。", duration: 5 },
        { type: "objective", text: "蓋つきの皿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sara", label: "蓋つきの皿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sara" }, volume: 0.6 },
        { type: "subtitle", text: "醤油差しの口から、ぽたり。黒い、髪の毛が、からんで、出る。", duration: 5 },
        { type: "objective", text: "醤油差しを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shoyu", label: "醤油差しを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "shoyu" }, volume: 0.6 },
        { type: "subtitle", text: "注文タブレット。「ご注文を、ありがとうございました。あなた、一名様」", duration: 5 },
        { type: "objective", text: "タブレットを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tablet", label: "タブレットを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tablet" }, volume: 0.6 },
        { type: "subtitle", text: "蓋つきの皿が、あなたの席の前で、止まる。どの席の前でも、止まる。", duration: 5 },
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
        { type: "subtitle", text: "レーンが、勝手に、回りだす。皿が、一枚、流れてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座席の影に、板前姿の人影。包丁を、まな板に、トントン、と、規則的に。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "板前が、蓋つきの皿を、掲げる。蓋を、開ける。「へい、お待ち」。中身は、あなたの、片目。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kz-hito2", visible: false },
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
        { type: "lights", group: "kz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の暖簾が、重く、垂れる。レーンの流れが、あなたの方へ、加速する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kz-hito2", visible: true },
        { type: "move", target: "kz-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回転寿司の流れてくるもの",
          text: "「へい、おあがり」\n翌朝、回転寿司のレーンに、一皿だけ、残る。ネタは、写真のような、あなたの、笑顔。",
        },
      ],
    })),
  ],
};
