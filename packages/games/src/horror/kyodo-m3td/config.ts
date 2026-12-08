import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「郷土資料館」の演出データ。
 * 館内灯 group hall、奥の灯り group deep、展示ケースの看板 case1〜4（interact）、土偶 dogu1〜4、人影 curator。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyodo-m3td",
  title: "郷土資料館",
  intro: [
    "閉館後の郷土資料館。展示物の配置を、点検する当番。",
    "土偶は、四点。向きは、すべて入口側のはず。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 10] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.008 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.15 },
        { type: "subtitle", text: "閉館後の郷土資料館。展示物の配置を、台帳どおりか、点検する。", duration: 5 },
        { type: "objective", text: "土偶の向きを四つ、確認する" },
      ],
    },
    {
      id: "ledger",
      when: { type: "look", target: "ledger", maxAngleDeg: 35, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "台帳：土偶、全四点。向きは、すべて入口側。", duration: 5 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "case1", label: "向きを確認する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "其の一。入口の方を向いている。……顔の彫りが、前よりも、はっきりしている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "case2", label: "向きを確認する", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "其の二。……さっきより、こちら向きに、寄っている。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "turn1",
      when: { type: "lookAway", target: "dogu1", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "face", target: "dogu1" },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "背後で、陶器の擦れる音。振り向くと、其の一が、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "auto-t",
      when: { type: "time", at: 70 },
      unless: ["c1"],
      actions: [
        { type: "face", target: "dogu1" },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示ケースの中で、何かが、ことり、と動いた。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "case3", label: "向きを確認する", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "face", target: "dogu2" },
        { type: "face", target: "dogu3" },
        { type: "subtitle", text: "其の三。目を離した隙に、其の二も、こちらを向いた。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 135 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "face", target: "dogu4" },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.8 },
        { type: "flicker", duration: 0.6 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "館内の灯りが落ちた。四つの土偶が、全部、こちらを向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "奥の特別展示を確かめる" },
      ],
    },
    {
      id: "deep",
      when: { type: "time", at: 185 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "deep", on: true },
        { type: "visible", target: "curator", visible: true },
        { type: "face", target: "curator" },
        { type: "sound", sound: "whisper", at: { node: "curator" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "奥の部屋に、灯りが点いた。学芸員のような人が、立っている。胸の名札は、読めない。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "curator", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["deep"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curator" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curator" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "郷土資料館",
          text: "翌朝の点検で、土偶は五点になっていた。台帳には、四点としか、書かれていなかった。\n五点目の土偶の顔は、あなたによく似ていた。",
        },
      ],
    })),
  ],
};
