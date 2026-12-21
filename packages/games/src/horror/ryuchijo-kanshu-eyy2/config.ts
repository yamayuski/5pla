import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「留置場の看守室」の演出データ。
 * 巡回表 junkai → bou → kagibako → monitor の interact 連鎖、zone 発火の消灯、人影 shuukan / keisatsu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryuchijo-kanshu-eyy2",
  title: "留置場の看守室",
  intro: [
    "深夜の警察署。",
    "遠くで、電話が、鳴っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.045, 0.045], density: 0.015 },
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
        { type: "subtitle", text: "夜勤の見回り。留置場の房を、一つずつ、確認する。", duration: 5 },
        { type: "objective", text: "巡回表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "junkai", label: "巡回表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junkai" }, volume: 0.6 },
        { type: "subtitle", text: "巡回表の在房欄が、「一」。昨夜は、「零」。筆跡は、あなたの字。", duration: 5 },
        { type: "objective", text: "房を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bou", label: "房を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bou" }, volume: 0.6 },
        { type: "subtitle", text: "房の扉の小窓から、息の跡。曇りが、内側から、広がっていく。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagibako", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、一本、足りない。最後の持ち出し者は、今夜のあなた。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "monitor", label: "モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "房内モニター。空の房に、あなたが、座っている。こちらを、見上げて。", duration: 5 },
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
        { type: "subtitle", text: "廊下の蛍光灯が、奥から、順に、落ちる。房の扉が、次々に、閉まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shuukan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "開いた房の奥に、被疑者の影。壁に額をつけて、こちらに、背を向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shuukan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shuukan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "keisatsu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "廊下の奥から、制服の人影。顔は、帽子の影。鍵束を鳴らし、ゆっくり、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "keisatsu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "keisatsu", visible: false },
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
        { type: "lights", group: "ry", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "房の中から、鍵を、回す音がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ry", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "keisatsu", visible: true },
        { type: "move", target: "keisatsu", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keisatsu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keisatsu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keisatsu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "留置場の看守室",
          text: "「在房　一」\n翌朝、留置場の記録に、房番号と、あなたの名前が、あった。罪名の欄は、空白。鍵は、内側から、かかっていた。",
        },
      ],
    })),
  ],
};
