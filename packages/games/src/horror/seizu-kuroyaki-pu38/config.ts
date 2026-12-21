import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製図室の青焼き」の演出データ。
 * interact 連鎖、zone 発火、人影 shozu / shozu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seizu-kuroyaki-pu38",
  title: "製図室の青焼き",
  intro: [
    "夜の製図室。",
    "時計の秒針だけが、響く。",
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
        { type: "subtitle", text: "深夜の設計事務所。提出前の図面を、確認する。", duration: 5 },
        { type: "objective", text: "製図台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seizu", label: "製図台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seizu" }, volume: 0.6 },
        { type: "subtitle", text: "図面の端。見覚えのない部屋に、小さな寸法が書かれている。「人一人分」。", duration: 5 },
        { type: "objective", text: "青焼き機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "aoyaki", label: "青焼き機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "aoyaki" }, volume: 0.6 },
        { type: "subtitle", text: "青焼き機から出てきた図面。あなたの今いる部屋の中に、赤い丸がある。", duration: 5 },
        { type: "objective", text: "図面棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zumen", label: "図面棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zumen" }, volume: 0.6 },
        { type: "subtitle", text: "図面棚の巻物が、全て、同じ図面。どの図面にも、出口が、描かれていない。", duration: 5 },
        { type: "objective", text: "建築模型を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mokei", label: "建築模型を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mokei" }, volume: 0.6 },
        { type: "subtitle", text: "建築模型の屋根を外す。中に、あなたにそっくりの、小さな人形。", duration: 5 },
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
        { type: "subtitle", text: "青焼き機が、勝手に、唸る。紙の焼ける、アンモニアの匂い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shozu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "図面棚の陰に、作業着の人影。製図台に覆いかぶさり、あなたの図面に、赤鉛筆で、何かを書き足している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shozu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shozu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shozu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "図面の中の「窓のない部屋」が、現実に、せり出す。壁が、内側から、押し広げられ、無数の手が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shozu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shozu2", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "図面どおりに、壁が、迫ってくる。出口の扉が、図面から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shozu2", visible: true },
        { type: "move", target: "shozu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shozu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shozu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shozu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製図室の青焼き",
          text: "「図面どおりです」\n翌朝、完成した建物には、窓のない部屋が一つあった。中から、あなたの鉛筆が、見つかった。",
        },
      ],
    })),
  ],
};
