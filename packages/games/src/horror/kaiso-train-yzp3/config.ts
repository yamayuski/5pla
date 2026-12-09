import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回送」の演出データ。
 * 車内の照明 group car、座席の人影 p1〜p5（最初は非表示）、乗務員室の扉 front-door と看板 cab-sign、
 * 乗務員室の conductor、運転室の照明 group cab。フック：showStation / brake。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaiso-train-yzp3",
  title: "回送",
  intro: [
    "終電で寝過ごした。目を開けると、車内は自分ひとり。",
    "行先表示は「回送」。……いつから、この電車は止まっていないのだろう。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.02, 0.03, 0.03], density: 0.012 },
  ambient: { intensity: 0.09, color: [0.8, 0.9, 0.85] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 40, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "subtitle", text: "規則的なレールの音。乗客は、誰もいない。", duration: 5 },
        { type: "objective", text: "先頭の乗務員室へ行き、運転士に降ろしてもらう" },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "p1-appear",
      when: { type: "time", at: 40 },
      actions: [
        { type: "flicker", duration: 0.5 },
        { type: "visible", target: "p1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "（ピンポーン）まもなく、停車します。", duration: 4 },
      ],
    },
    {
      id: "p1-seen",
      when: { type: "look", target: "p1", maxAngleDeg: 30, maxDistance: 12 },
      requires: ["p1-appear"],
      actions: [
        { type: "heartbeat", bpm: 72 },
        { type: "subtitle", text: "さっきまで、あの席は空いていた。うつむいたまま、動かない。", duration: 5 },
      ],
    },
    {
      id: "p1-away",
      when: { type: "lookAway", target: "p1", minAngleDeg: 70 },
      requires: ["p1-seen"],
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "visible", target: "p2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "station",
      when: { type: "time", at: 95 },
      actions: [
        { type: "custom", name: "showStation" },
        { type: "sound", sound: "static", at: { node: "p2" }, volume: 0.5 },
        { type: "subtitle", text: "車内放送「次は、あなたの駅。あなたの駅。お降りの方は、お知らせください」", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "p3-appear",
      when: { type: "time", at: 130 },
      actions: [
        { type: "lights", group: "car", on: false },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "visible", target: "p3", visible: true },
        { type: "visible", target: "p4", visible: true },
        { type: "subtitle", text: "停電。復旧したとき、座っている人が増えていた。", duration: 5 },
      ],
    },
    {
      id: "p3-on",
      when: { type: "after", trigger: "p3-appear", delay: 2.2 },
      actions: [{ type: "lights", group: "car", on: true }, { type: "flicker", duration: 0.8 }],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "brake",
      when: { type: "time", at: 185 },
      actions: [
        { type: "custom", name: "brake" },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "visible", target: "p5", visible: true },
        { type: "subtitle", text: "急ブレーキ。つり革が一斉に揺れ、座っていた全員が、こちらを向いた。", duration: 6 },
        { type: "face", target: "p1" },
        { type: "face", target: "p2" },
        { type: "face", target: "p3" },
        { type: "face", target: "p4" },
        { type: "face", target: "p5" },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dim",
      when: { type: "after", trigger: "brake", delay: 3 },
      actions: [
        { type: "lights", group: "car", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "objective", text: "乗務員室の扉を開ける" },
      ],
    },
    {
      id: "open-cab",
      when: { type: "interact", target: "cab-sign", label: "乗務員室の扉を開ける", maxDistance: 3 },
      requires: ["dim"],
      unless: SCARES,
      actions: [
        { type: "door", door: "front-door", state: "unlock" },
        { type: "door", door: "front-door", state: "open" },
        { type: "lights", group: "cab", on: true },
        { type: "visible", target: "conductor", visible: true },
        { type: "sound", sound: "creak", at: { node: "front-door" }, volume: 0.7 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "運転席に、制服の背中。……ゆっくりと、振り返る。", duration: 5 },
      ],
    },
    {
      id: "open-auto",
      when: { type: "after", trigger: "dim", delay: 40 },
      unless: ["open-cab", ...SCARES],
      actions: [
        { type: "door", door: "front-door", state: "unlock" },
        { type: "door", door: "front-door", state: "open" },
        { type: "lights", group: "cab", on: true },
        { type: "visible", target: "conductor", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉が、ひとりでに開いた。運転席の制服が、こちらを向いている。", duration: 5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "conductor", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["open-cab", "open-auto"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "conductor" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "conductor" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回送",
          text: "翌朝、車庫に入った回送電車の最後尾で、乗客の数が一人多いと報告された。\n運転士は三日前から、ずっと無人のはずの車両を、運転していたと言う。",
        },
      ],
    })),
  ],
};
