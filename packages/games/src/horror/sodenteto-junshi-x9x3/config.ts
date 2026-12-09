import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「送電鉄塔の巡視路」の演出データ。
 * 点検箱 box-a/b の interact 連鎖、ゾーン z1、人影 ahead / behind、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sodenteto-junshi-x9x3",
  title: "送電鉄塔の巡視路",
  intro: [
    "山の尾根の送電鉄塔の巡視路。",
    "送電線の唸りだけが、頭の上を渡っていく。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.16, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山の尾根の送電鉄塔の巡視。三基ぶん、番号札と点検箱を、確かめて歩く。", duration: 5 },
        { type: "objective", text: "一基目の点検箱を開ける" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "box-a", label: "点検箱を確認する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "box-a" }, volume: 0.6 },
        { type: "subtitle", text: "頭上の送電線が、低く、唸っている。点検簿には、すでに、あなたの署名。", duration: 5 },
        { type: "objective", text: "二基目へ進む" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "ahead", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "前方の鉄塔の下に、作業着の人。ヘルメットが、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ahead", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ahead", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "box-b", label: "二基目の点検箱を確認する", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "box-b" }, volume: 0.6 },
        { type: "subtitle", text: "番号札は「No.2」。点検簿の署名は、あなたの名前、先に、三基ぶん。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 16], radius: 2.5 },
      requires: ["b2"],
      actions: [
        { type: "sound", sound: "buzz", at: "behind", volume: 0.6 },
        { type: "lights", group: "ridge", on: false },
        { type: "subtitle", text: "送電線の唸りが、大きくなった。背後の灯りが、消えた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "be1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "来た道に、背の高い人影。鉄塔の上から、降りてきたような姿勢で。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "be1-gone",
      when: { type: "lookAway", target: "behind", minAngleDeg: 70 },
      requires: ["be1"],
      actions: [
        { type: "visible", target: "behind", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "ridge", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 118 },
        { type: "subtitle", text: "送電線が、一際、大きく、鳴いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ridge", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "behind", visible: true },
        { type: "move", target: "behind", to: [0, 0, 10], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "behind", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "behind" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "behind" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "送電鉄塔の巡視路",
          text: "「点検、完了しました」\n翌朝、鉄塔の点検簿には、あなたの署名の下に、「登頂済」と、赤い印が押されていた。",
        },
      ],
    })),
  ],
};
