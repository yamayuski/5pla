import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「タクシー会社の営業所」の演出データ。
 * interact 連鎖、zone 発火、人影 untenshu / untenshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takusi-kanri-lqfp",
  title: "タクシー会社の営業所",
  intro: [
    "深夜のタクシー営業所。",
    "遠くで、アイドリングの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "深夜のタクシー営業所。日報を、整理する。", duration: 5 },
        { type: "objective", text: "配車無線機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "musen11", label: "配車無線機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen11" }, volume: 0.6 },
        { type: "subtitle", text: "無線が呼ぶのは、あなたの車番。「お客様、お待ちです。霊園前、一名」。", duration: 5 },
        { type: "objective", text: "運転日報を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nippou", label: "運転日報を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nippou" }, volume: 0.6 },
        { type: "subtitle", text: "日報の最終行。乗車地、この営業所。降車地、空白。運賃、あなたの、年齢。", duration: 5 },
        { type: "objective", text: "車庫の鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagibako", label: "車庫の鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kagibako" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、全て、揃っている。それなのに、車庫から、エンジン音。", duration: 5 },
        { type: "objective", text: "仮眠室の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shimin", label: "仮眠室の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "shimin" }, volume: 0.6 },
        { type: "subtitle", text: "仮眠室の扉が、内側から、ノックされる。三回。ゆっくり。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "無線から、ノイズに混じり、行き先を告げる声。誰かが、乗っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "仮眠室の前に、運転手。ネクタイを締め、手袋をはめ、微動だにせず、無線に、返事をしない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "営業所のシャッターが、轟音と共に開く。無数のヘッドライトが、あなたを、照らす。運転手が、後部座席のドアを、開けた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車庫のシャッターが、少しずつ、持ち上がる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu2", visible: true },
        { type: "move", target: "untenshu2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "タクシー会社の営業所",
          text: "「どちらまで？」\n翌朝、営業所の日報に、新しい乗務員の記録。無線は、あなたの声で、毎晩、霊園前への配車を、告げ続けた。",
        },
      ],
    })),
  ],
};
