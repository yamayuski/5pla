import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「百度参りの石段」の演出データ。
 * interact 連鎖、zone 発火、人影 hy-hito / hy-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hyaku-c-jdvd",
  title: "百度参りの石段",
  intro: [
    "夜の山の神社。",
    "砂利の音、風と虫。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "願掛けの夜。参道の石段を、のぼる。", duration: 5 },
        { type: "objective", text: "百度石を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ishi", label: "百度石を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "ishi" }, volume: 0.6 },
        { type: "subtitle", text: "石段の下から、足音が、ひとつ、ついてくる。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "鈴が、誰も触れていないのに、鳴る。", duration: 5 },
        { type: "objective", text: "鈴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "suzu", label: "鈴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "石灯籠の火が、ふっと消える。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toro", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "toro" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱の中で、小銭が、転がる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "石に刻まれた、正の字。あなたが数えたのは、十。刻みは、すでに、九十九。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hy-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "拝殿の奥。白装束の人影が、頭に蝋燭を立て、拝殿に向かって、延々と、頭を下げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hy-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hy-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蝋燭の人影が、首を振り向かせ、藁人形を掲げ、口だけで笑って、迫ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hy-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hy-hito2", visible: false },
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
        { type: "lights", group: "hy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鳥居の下に、霧が降り、参道が、見えなくなる。足音が、全て、背後で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hy-hito2", visible: true },
        { type: "move", target: "hy-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hy-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hy-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "百度参りの石段",
          text: "「百度、満願」\n翌朝、百度石の正の字に、新たな一画。拝殿の前に、あなたの履物が、揃えて、置かれている。",
        },
      ],
    })),
  ],
};
