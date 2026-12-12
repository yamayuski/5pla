import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ドライブインの駐車場」の演出データ。
 * interact 連鎖、zone 発火、人影 untensha / untensha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "drive-in-chuusha-jo-fdd3",
  title: "ドライブインの駐車場",
  intro: [
    "深夜のドライブイン。",
    "遠くで、車のエンジン音。",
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
        { type: "subtitle", text: "深夜のドライブイン。駐車場を、見回る。", duration: 5 },
        { type: "objective", text: "窓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mado4", label: "窓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado4" }, volume: 0.6 },
        { type: "subtitle", text: "駐車場の車が、一台、増えている。全て、エンジンがかかったまま。運転席は、空。", duration: 5 },
        { type: "objective", text: "レジ台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rejiba", label: "レジ台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rejiba" }, volume: 0.6 },
        { type: "subtitle", text: "レジの記録。今夜の客、全員、支払い済み。名前は、無記名。人数は、車の数と、同じ。", duration: 5 },
        { type: "objective", text: "食券機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shokken2", label: "食券機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shokken2" }, volume: 0.6 },
        { type: "subtitle", text: "食券機に、食券が、一枚。「定食　ご一緒に　あなたも」。", duration: 5 },
        { type: "objective", text: "ジュークボックスを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "juke", label: "ジュークボックスを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "juke" }, volume: 0.6 },
        { type: "subtitle", text: "ジュークボックスが、勝手に、掛かる。曲は、古い、カーラジオの、雑音。", duration: 5 },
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
        { type: "subtitle", text: "駐車場に、また一台、車が、入ってくる。ライトは、点いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untensha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の駐車場に、運転席から出てくる人影。ドアを開けたまま、立ち尽くし、こちらを、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untensha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untensha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untensha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "駐車場の全ての車のヘッドライトが、店内を、照らす。窓ガラスを割り、無数の運転手が、押し入る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untensha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untensha2", visible: false },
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
        { type: "lights", group: "dr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "駐車場の車が、店の出入口に、ぴたりと、横付けされ、ライトで、窓を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untensha2", visible: true },
        { type: "move", target: "untensha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untensha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untensha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untensha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ドライブインの駐車場",
          text: "「ごちそうさま」\n翌朝、駐車場に、無人の車が、一台、増えていた。助手席には、あなたの上着が、置かれていた。",
        },
      ],
    })),
  ],
};
