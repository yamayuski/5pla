import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「呼気検査機の音」の演出データ。
 * interact 連鎖、zone 発火、人影 yogisha / yogisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuki-kensa-hd2i",
  title: "呼気検査機の音",
  intro: [
    "夜の警察署。",
    "遠くで、廊下の靴音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の警察署。取調フロアの機材を、点検する。", duration: 5 },
        { type: "objective", text: "検知器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kenchiki", label: "検知器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kenchiki" }, volume: 0.6 },
        { type: "subtitle", text: "検知器の数値。零点零八、零点一五、零点三。誰が、吹いているのか。息は、あなたの、背後から。", duration: 5 },
        { type: "objective", text: "取調机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "torishirabe", label: "取調机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "torishirabe" }, volume: 0.6 },
        { type: "subtitle", text: "取調机の記録用紙。調書の氏名欄が、あなたの名前。「自白」の欄に、署名が、ある。", duration: 5 },
        { type: "objective", text: "マジックミラーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mirror3", label: "マジックミラーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mirror3" }, volume: 0.6 },
        { type: "subtitle", text: "マジックミラーの向こうに、誰か。ガラスを、内側から、叩く音。", duration: 5 },
        { type: "objective", text: "留置の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ryuchi", label: "留置の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ryuchi" }, volume: 0.6 },
        { type: "subtitle", text: "留置の扉の窓に、顔。いるはずのない、留置者。あなたを、指差している。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "検知器が、ぴ、と鳴る。「測定中」。マウスピースが、濡れている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yogisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "マジックミラーの向こうに、背広の人影。取調机の椅子に座り、あなたを、見上げている。向こうからは、見えるはずがない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yogisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yogisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yogisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ミラーが砕け、留置の扉が、全て、開く。無数の手が、あなたの肩を、押さえつける。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yogisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yogisha2", visible: false },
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
        { type: "lights", group: "sk3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "取調室の扉が、外から、施錠される。ミラーの向こうの灯りが、点く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yogisha2", visible: true },
        { type: "move", target: "yogisha2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yogisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yogisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yogisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "呼気検査機の音",
          text: "「自供、取れました」\n翌朝、調書の最後のページに、あなたの署名と、「本人が、認めた」の、判が、押されていた。",
        },
      ],
    })),
  ],
};
