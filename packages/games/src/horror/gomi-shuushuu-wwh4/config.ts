import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ごみ集積所の分別」の演出データ。
 * 燃えるごみ袋 fukuro → bunbetsu → fuda2 → container の interact 連鎖、zone 発火の収集車、人影 hirou / gomiman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-shuushuu-wwh4",
  title: "ごみ集積所の分別",
  intro: [
    "深夜のごみ集積所。",
    "遠くで、収集車の、バック音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "深夜のごみ集積所。不法投棄を、分別して回収する。", duration: 5 },
        { type: "objective", text: "燃えるごみの袋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fukuro", label: "燃えるごみの袋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fukuro" }, volume: 0.6 },
        { type: "subtitle", text: "袋の中。あなたの、先週のごみ。レシート、ペットボトル、使った付箋。全部、あなたの、もの。", duration: 5 },
        { type: "objective", text: "分別表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bunbetsu", label: "分別表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bunbetsu" }, volume: 0.6 },
        { type: "subtitle", text: "分別表に、新しい項目。「人（燃えるごみ）」。回収日は、今日。", duration: 5 },
        { type: "objective", text: "不法投棄の札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fuda2", label: "不法投棄の札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fuda2" }, volume: 0.6 },
        { type: "subtitle", text: "不法投棄の警告札。投棄者の欄に、あなたの住所。違反回数は、数えきれない。", duration: 5 },
        { type: "objective", text: "コンテナを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "container", label: "コンテナを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "container" }, volume: 0.6 },
        { type: "subtitle", text: "コンテナの中から、咳き込む声。ごみの下に、人の指が、動いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "集積所の外に、収集車のエンジン音。ライトが、窓から、小屋を、照らす。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hirou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "袋の山の上に、清掃員。ごみ袋を、抱きしめて、ぶつぶつと、何かの名前を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hirou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hirou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gomiman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "コンテナの蓋を、押し上げて、ごみに覆われた人影。目だけが、白く、光る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gomiman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gomiman", visible: false },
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
        { type: "lights", group: "gs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "コンテナの蓋が、持ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gomiman", visible: true },
        { type: "move", target: "gomiman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gomiman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomiman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gomiman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ごみ集積所の分別",
          text: "「回収、完了」\n翌朝、ごみ収集車の記録に、「人（可燃）、一」と、書かれていた。回収場所は、あなたの家の前だった。",
        },
      ],
    })),
  ],
};
