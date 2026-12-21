import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「役場の戸籍保管庫」の演出データ。
 * 戸籍簿棚 koseki2 → list → etsuran → kinko2 の interact 連鎖、zone 発火の消灯、人影 shokuin2 / kosekisha、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakuba-kosekihon-2yu8",
  title: "役場の戸籍保管庫",
  intro: [
    "廃止された村役場。",
    "古い紙の、乾いた匂い。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.045, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "廃止された村役場。戸籍簿を、廃棄リストと、突き合わせる。", duration: 5 },
        { type: "objective", text: "戸籍簿棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koseki2", label: "戸籍簿棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "koseki2" }, volume: 0.6 },
        { type: "subtitle", text: "戸籍簿の一冊に、あなたの家族の欄。あなたの名前だけ、鉛筆で、薄く、書かれている。", duration: 5 },
        { type: "objective", text: "廃棄リストを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "list", label: "廃棄リストを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "list" }, volume: 0.6 },
        { type: "subtitle", text: "廃棄リストの「処理済」欄に、あなたの名前。鉛筆の線が、まだ、動いている。", duration: 5 },
        { type: "objective", text: "閲覧机を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "etsuran", label: "閲覧机を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "etsuran" }, volume: 0.6 },
        { type: "subtitle", text: "閲覧机の閲覧記録。今夜の閲覧者は、あなた。その一行前も、あなた。何十年も前から。", duration: 5 },
        { type: "objective", text: "金庫を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kinko2", label: "金庫を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kinko2" }, volume: 0.6 },
        { type: "subtitle", text: "金庫の中から、鉛筆を、削る音。扉に、内側から、爪の跡。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "保管庫の灯りが、棚の列ごとに、落ちる。紙の擦れる音が、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shokuin2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "金庫の前に、制服の職員。背を向けたまま、あなたの名前を、鉛筆で、書き足し続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shokuin2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shokuin2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kosekisha", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の奥から、背広の人影。戸籍簿を、抱えたまま、顔のない顔で、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kosekisha", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kosekisha", visible: false },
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
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚の向こうで、消しゴムを、かける音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kosekisha", visible: true },
        { type: "move", target: "kosekisha", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kosekisha", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kosekisha" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kosekisha" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "役場の戸籍保管庫",
          text: "「抹消完了」\n翌朝、役場の戸籍簿から、あなたの名前が、消えていた。鉛筆の跡だけが、紙に、薄く、残っていた。",
        },
      ],
    })),
  ],
};
