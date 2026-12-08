import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「給水塔」の演出データ。
 * 階段室の照明 group stair、タンク室 group tank、人影 swimmer、扉 hatch、水位計 level。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyusuito-687d",
  title: "給水塔",
  intro: [
    "古い給水塔の定期点検。点検簿には「単独作業禁止」とある。",
    "来たのは、あなた一人だ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 5] },
  fog: { color: [0.03, 0.05, 0.06], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ポンプの低い唸り。点検簿に、点検者は一名とある。", duration: 5 },
        { type: "objective", text: "階段を上がって水位計を確認する" },
      ],
    },
    {
      id: "read1",
      when: { type: "interact", target: "level", label: "水位計を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "水位 62%。…さっきも、62%だった気がする。", duration: 5 },
        { type: "sound", sound: "drip", at: { node: "level" }, volume: 0.5 },
      ],
    },
    {
      id: "climb1",
      when: { type: "zone", center: [0, 1.5, 9], radius: 2.5 },
      actions: [
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "水位計 71%。……上がっている。まだ、タンクにも入っていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "knock",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "コン、コン。点検口の内側から。……水の音に、混ざって。", duration: 4 },
      ],
    },
    {
      id: "climb2",
      when: { type: "zone", center: [0, 1.5, 13], radius: 2.5 },
      actions: [
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水位計 88%。階段の壁が、濡れはじめている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
        { type: "fog", density: 0.05, duration: 4 },
      ],
    },
    {
      id: "behind",
      when: { type: "time", at: 130 },
      actions: [
        { type: "lights", group: "stair", on: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "下から、濡れた足音が上がってくる。", duration: 5 },
        { type: "drone", level: 0.25 },
      ],
    },
    {
      id: "restore",
      when: { type: "after", trigger: "behind", delay: 4 },
      actions: [
        { type: "lights", group: "stair", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "振り返っても、階段には水たまりだけ。足跡は、あなたのほうへ向かっている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "hatch-open",
      when: { type: "interact", target: "hatch-sign", label: "点検口を開ける", maxDistance: 3 },
      requires: ["restore"],
      unless: SCARES,
      actions: [
        { type: "door", door: "hatch", state: "unlock" },
        { type: "door", door: "hatch", state: "open" },
        { type: "sound", sound: "creak", at: { node: "hatch" }, volume: 0.8 },
        { type: "lights", group: "tank", on: true },
        { type: "visible", target: "swimmer", visible: true },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "点検口の向こうに、濡れた長い髪。", duration: 5 },
      ],
    },
    {
      id: "hatch-auto",
      when: { type: "time", at: 190 },
      unless: ["hatch-open", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "hatch", state: "unlock" },
        { type: "door", door: "hatch", state: "open" },
        { type: "sound", sound: "slam", at: { node: "hatch" }, volume: 0.9 },
        { type: "lights", group: "tank", on: true },
        { type: "visible", target: "swimmer", visible: true },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "水位計 100%。点検口が、内側から押し開けられた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "swimmer", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["hatch-open", "hatch-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swimmer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swimmer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "給水塔",
          text: "翌朝、管理会社は『点検者の入館記録なし』と答えた。\nその日から、周辺の家の蛇口から、長い髪が一本ずつ出てくるようになった。",
        },
      ],
    })),
  ],
};
