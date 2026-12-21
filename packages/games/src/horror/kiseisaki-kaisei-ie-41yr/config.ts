import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「帰省した実家の客間」の演出データ。
 * interact 連鎖、zone 発火、人影 kisei-obaa / kisei-obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kiseisaki-kaisei-ie-41yr",
  title: "帰省した実家の客間",
  intro: [
    "お盆の夜の実家。",
    "蝉の声が、止んだ。",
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
        { type: "subtitle", text: "お盆の実家。客間で、眠れずにいる。", duration: 5 },
        { type: "objective", text: "蚊帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaya", label: "蚊帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaya" }, volume: 0.6 },
        { type: "subtitle", text: "蚊帳の外に、小さな足跡。畳に、濡れた土が、点々と。", duration: 5 },
        { type: "objective", text: "仏壇を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "butsudan", label: "仏壇を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "butsudan" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の灯が、客間の方へ、傾く。遺影の顔が、さっきと、違う。", duration: 5 },
        { type: "objective", text: "扇風機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senpuki", label: "扇風機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senpuki" }, volume: 0.6 },
        { type: "subtitle", text: "扇風機が、止まっているのに、風が、首筋に、当たる。", duration: 5 },
        { type: "objective", text: "卓袱台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chabudai", label: "卓袱台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chabudai" }, volume: 0.6 },
        { type: "subtitle", text: "卓袱台に、お茶が、一人分、増えている。まだ、湯気が、立っている。", duration: 5 },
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
        { type: "subtitle", text: "蚊帳が、ふわり、と、揺れた。扇風機は、首を、向こうへ、向けている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kisei-obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たり、見覚えのない、着物の老人。「おかえり」と、口だけが、動く。声は、背後から。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kisei-obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kisei-obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kisei-obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "襖が、すべて、開く。家族の寝床は、空。着物の影が、廊下いっぱいに、「おかえり」と、詰まる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kisei-obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kisei-obaa2", visible: false },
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
        { type: "lights", group: "ki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の戸が、すべて、閉まる。「おかえり」の声が、襖一枚の向こうまで、来る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kisei-obaa2", visible: true },
        { type: "move", target: "kisei-obaa2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kisei-obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kisei-obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kisei-obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "帰省した実家の客間",
          text: "「おかえり、ずっと、まってた」\n翌朝、家族は、客間に、あなたの布団が、敷かれていないのに、気づいた。蚊帳だけが、揺れていた。",
        },
      ],
    })),
  ],
};
