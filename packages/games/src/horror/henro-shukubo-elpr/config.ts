import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「遍路宿の相部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 henro-sou / henro-sou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "henro-shukubo-elpr",
  title: "遍路宿の相部屋",
  intro: [
    "夜の遍路宿。",
    "遠くで、鈴の音。",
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
        { type: "subtitle", text: "夜の遍路宿。相部屋で、眠りに就く。", duration: 5 },
        { type: "objective", text: "布団の列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "futon", label: "布団の列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "納経帳の最後の頁。朱印の代わりに、あなたの名前が、墨で、書かれている。", duration: 5 },
        { type: "objective", text: "笈摺を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "oizuru", label: "笈摺を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "oizuru" }, volume: 0.6 },
        { type: "subtitle", text: "笈摺が、一枚、あなたの布団の上に、畳んで、置かれている。", duration: 5 },
        { type: "objective", text: "納経帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nokyo", label: "納経帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "nokyo" }, volume: 0.6 },
        { type: "subtitle", text: "鈴の音が、部屋の隅から、枕元へ。一歩ごと、近づく。", duration: 5 },
        { type: "objective", text: "鈴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suzu", label: "鈴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "布団の列が、一組ずつ、空になっていく。ぺたり、と、足音。", duration: 5 },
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
        { type: "subtitle", text: "布団の数を、数える。六組。目を離すと、七組に、増えていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "henro-sou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "布団の列の端、笠を深くかぶった、巡礼姿の人影。顔のあたりから、鈴の音が、鳴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "henro-sou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "henro-sou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "henro-sou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "部屋中の笈摺が、立ち上がる。笠の下は、すべて、空洞。無数の鈴が、一斉に、鳴り響く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "henro-sou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "henro-sou2", visible: false },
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
        { type: "lights", group: "hr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "宿の戸が、開かない。廊下の向こうから、鈴の音が、近づく。杖を突く、音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "henro-sou2", visible: true },
        { type: "move", target: "henro-sou2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "henro-sou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "henro-sou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "henro-sou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "遍路宿の相部屋",
          text: "「いっしょに、まいりましょう」\n翌朝、宿の玄関には、あなたの、杖と、鈴だけが、残されていた。",
        },
      ],
    })),
  ],
};
