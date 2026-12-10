import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銭湯の番台」の演出データ。
 * 脱衣かご kago2 → taijuu → chomen → yokushitsu の interact 連鎖、zone 発火の湯気、人影 yuaga / yukemuri、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentou-yu-ban-97kn",
  title: "銭湯の番台",
  intro: [
    "閉店後の銭湯。",
    "遠くで、水の、滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.06, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の銭湯。脱衣所の忘れ物を、回収する。", duration: 5 },
        { type: "objective", text: "脱衣かごを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago2", label: "脱衣かごを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kago2" }, volume: 0.6 },
        { type: "subtitle", text: "かごに、あなたの服。着た覚えは、ある。まだ、着ているはずの服が、畳んである。", duration: 5 },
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
        { type: "sound", sound: "thud", at: { node: "taijuu" }, volume: 0.6 },
        { type: "subtitle", text: "体重計。目盛りが、ゼロのまま、動かない。乗った足の跡だけが、濡れている。", duration: 5 },
        { type: "objective", text: "番台の帳面を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chomen", label: "番台の帳面を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chomen" }, volume: 0.6 },
        { type: "subtitle", text: "帳面。「本日の入浴客：一名」。退出時刻の欄が、まだ、空欄。", duration: 5 },
        { type: "objective", text: "浴室の戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yokushitsu", label: "浴室の戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "yokushitsu" }, volume: 0.6 },
        { type: "subtitle", text: "浴室の戸の曇りガラスに、手形。内側から、叩く。「まだ、入っとる」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気が、脱衣所に、流れ込む。照明が、ゆっくり、暗くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuaga", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "脱衣所の隅に、浴衣の老人。扇風機の前に、座り、首を、一定間隔で、回し続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuaga", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuaga", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yukemuri", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "浴室の湯気の中から、濡れた人影。タオルを首に、巻いて、「ええ湯じゃった」と、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yukemuri", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yukemuri", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "浴室の戸が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yukemuri", visible: true },
        { type: "move", target: "yukemuri", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yukemuri", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukemuri" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukemuri" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銭湯の番台",
          text: "「ええ湯じゃった」\n翌朝、銭湯の下駄箱に、あなたの靴が、一足。浴槽の底に、あなたの上着が、沈んでいた。",
        },
      ],
    })),
  ],
};
