import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「大型トラックの仮眠室」の演出データ。
 * interact 連鎖、zone 発火、人影 kakurego / kakurego2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "senzai-kaiko-yoru-g1ne",
  title: "大型トラックの仮眠室",
  intro: [
    "深夜のサービスエリア。",
    "遠くで、トラックの走行音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "深夜のサービスエリア。トラックの運転席で、仮眠をとる。", duration: 5 },
        { type: "objective", text: "荷台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nidai", label: "荷台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nidai" }, volume: 0.6 },
        { type: "subtitle", text: "荷台から、中身を、動かす音。荷物ではない、重く湿った、何か。", duration: 5 },
        { type: "objective", text: "運転席のドアを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "door3", label: "運転席のドアを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "door3" }, volume: 0.6 },
        { type: "subtitle", text: "運転席のドアを、叩く音。外に、誰もいない。叩く位置が、高くなる。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jihanki3", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jihanki3" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の缶が、全部、同じ。「あたたかい　おいしい　夜」。", duration: 5 },
        { type: "objective", text: "給油機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kyuyu", label: "給油機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyuyu" }, volume: 0.6 },
        { type: "subtitle", text: "給油機のノズルから、ガソリンではなく、水。ぽたぽた、足元に、溜まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くの高速道路を、走る車の音が、止んだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakurego", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "荷台の後ろに、フードの人影。荷台の扉に、掌を押し当て、中の音を、聞いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakurego", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakurego", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakurego2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "荷台の扉が、一斉に、跳ね開く。無数の腕が、闇から、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakurego2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakurego2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "トラックの荷台が、ゆっくり、開き始める。サービスエリアの照明が、全て、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakurego2", visible: true },
        { type: "move", target: "kakurego2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakurego2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakurego2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakurego2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "大型トラックの仮眠室",
          text: "「乗せてって」\n翌朝、トラックの助手席に、濡れた足跡。ドライバーの靴は、一人分、多かった。",
        },
      ],
    })),
  ],
};
