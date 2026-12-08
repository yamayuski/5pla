import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「るすばん」の演出データ。
 * 居間の照明 group living / hall / closet、インターホン monitor（調べる対象）と monitor-b、TV の tv、
 * 廊下の扉 hall-door、玄関 front-door、押し入れの closet-door とその中の visitor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "intercom-home-z0n5",
  title: "るすばん",
  intro: [
    "団地の六畳間。母は「すぐ帰るから」と言って出ていった。",
    "冷蔵庫の貼り紙に、見慣れない「おやくそく」が増えている。",
  ],
  spawn: { position: [0, 1.5, 2.2], lookAt: [-1.6, 1.5, 6] },
  fog: { color: [0.03, 0.025, 0.02], density: 0.02 },
  ambient: { intensity: 0.12, color: [1, 0.9, 0.75] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 10, color: [1, 0.95, 0.85] },
  walkSpeed: 0.08,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "壁の時計の秒針と、冷蔵庫のうなり。母が帰るまで、ただ待つ。", duration: 5 },
        { type: "objective", text: "母が帰るまで留守番する" },
      ],
    },
    {
      id: "rules-read",
      when: { type: "look", target: "rules", maxAngleDeg: 20, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "三つ目の字だけ、母の字じゃない。「ただいま」を二回……？", duration: 5 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "chime-1",
      when: { type: "time", at: 45 },
      actions: [
        { type: "custom", name: "chimeFlash" },
        { type: "subtitle", text: "ピンポーン。モニターには「玄関前」。画面には、誰も映っていない。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "answer",
      when: { type: "interact", target: "monitor", label: "応答する", maxDistance: 2.6 },
      requires: ["chime-1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monitor" }, volume: 0.6 },
        { type: "sound", sound: "whisper", at: { node: "monitor" }, volume: 0.7 },
        { type: "subtitle", text: "「……ただいま」母の声に、少しだけ似ていた。貼り紙の三つ目を思い出す。", duration: 6 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "chime-2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "custom", name: "chimeFlash" },
        { type: "sound", sound: "knock", at: { node: "front-door" }, volume: 0.6 },
        { type: "subtitle", text: "ピンポーン。今度のモニターは、「家の中」と表示している。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "closet-open",
      when: { type: "time", at: 140 },
      actions: [
        { type: "door", door: "closet-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "closet-door" }, volume: 0.7 },
        { type: "subtitle", text: "押し入れの戸が、音もなく少しずつ開いていく。中は、真っ暗。", duration: 5 },
        { type: "drone", level: 0.15 },
      ],
    },
    {
      id: "tv-on",
      when: { type: "time", at: 175 },
      actions: [
        { type: "sound", sound: "static", at: { node: "tv" }, volume: 0.7 },
        { type: "flicker", duration: 0.7 },
        { type: "subtitle", text: "消したはずのテレビが砂嵐を映している。その砂嵐の中で、何かが数を数えている。", duration: 6 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "trap",
      when: { type: "time", at: 215 },
      actions: [
        { type: "door", door: "hall-door", state: "slam" },
        { type: "door", door: "hall-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "hall-door" }, volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "living", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "廊下の戸が閉まり、居間の明かりが落ちた。母の「ただいま」が、押し入れから聞こえる。", duration: 6 },
        { type: "objective", text: "押し入れの方を確かめる" },
      ],
    },
    {
      id: "visitor-show",
      when: { type: "after", trigger: "trap", delay: 7 },
      actions: [
        { type: "lights", group: "closet", on: true },
        { type: "visible", target: "visitor", visible: true },
        { type: "sound", sound: "breath", at: { node: "visitor" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "押し入れの上段に、白い服の人が正座している。「おかえりなさい、は？」", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "visitor", maxAngleDeg: 22, maxDistance: 10 },
      requires: ["visitor-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "visitor" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "visitor" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "るすばん",
          text: "帰宅した母が見たのは、きちんと正座で並んだ二人分の靴と、真っ暗な部屋。\n貼り紙の三つ目には、いつのまにか自分の名前が書き足されていた。",
        },
      ],
    })),
  ],
};
