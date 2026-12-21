import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銀行の貸金庫室」の演出データ。
 * interact 連鎖、zone 発火、人影 riyousha / riyousha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ginko-kinko-shuu-dtd7",
  title: "銀行の貸金庫室",
  intro: [
    "夜の銀行の貸金庫室。",
    "空調の、低い唸り。",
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
        { type: "subtitle", text: "夜の銀行。貸金庫室を、点検する。", duration: 5 },
        { type: "objective", text: "貸金庫の壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kinko", label: "貸金庫の壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kinko" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の一つ。「利用者　あなた。開設日　三十年前」。署名は、子どもの字。", duration: 5 },
        { type: "objective", text: "利用者名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo7", label: "利用者名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo7" }, volume: 0.6 },
        { type: "subtitle", text: "鍵の保管の一本だけ、毎夜、無くなる。朝には、戻る。湿って。", duration: 5 },
        { type: "objective", text: "鍵の保管を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagi6", label: "鍵の保管を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "kagi6" }, volume: 0.6 },
        { type: "subtitle", text: "防犯カメラの映像。貸金庫の扉が、内側から、一つずつ、開いている。", duration: 5 },
        { type: "objective", text: "防犯カメラを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "camera10", label: "防犯カメラを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "camera10" }, volume: 0.6 },
        { type: "subtitle", text: "貸金庫の一つが、あなたの名前の札。中から、小さく、ノック。", duration: 5 },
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
        { type: "subtitle", text: "貸金庫室の扉が、ゆっくり、閉まる。電子ロックの音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "riyousha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "金庫の前に、利用者。鍵を、鍵穴に、挿したまま、回せず、ずっと、泣いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "riyousha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "riyousha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "riyousha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貸金庫の全ての扉が、一斉に、開く。中から、無数の手が、あなたの顔に、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "riyousha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "riyousha2", visible: false },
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
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "貸金庫の鍵穴が、順に、かちゃ、と回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "riyousha2", visible: true },
        { type: "move", target: "riyousha2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "riyousha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銀行の貸金庫室",
          text: "「お預かりしていた、ものです」\n翌朝、貸金庫の名簿に、新しい契約。預けた物の欄に、あなたの名前。保管期間は、永久、だった。",
        },
      ],
    })),
  ],
};
