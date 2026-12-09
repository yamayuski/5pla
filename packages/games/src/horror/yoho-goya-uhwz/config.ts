import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「巣箱の羽音」の演出データ。
 * 巣箱 lid-1〜4 の interact 連鎖、点検簿の差し替え、入口 exit-door、人影 keeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoho-goya-uhwz",
  title: "巣箱の羽音",
  intro: [
    "山あいの養蜂小屋。夜は蜂が静かで、点検に向いている。",
    "巣箱を順に開けて数える。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 7] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.015 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の養蜂小屋。巣箱を順に開けて、蜂の数を点検簿に書く当番。", duration: 5 },
        { type: "objective", text: "巣箱1の蓋を開ける" },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "lid-1", label: "巣箱1を開ける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hive-1" }, volume: 0.5 },
        { type: "subtitle", text: "空っぽだ。なのに、中から低い唸りだけが聞こえる。", duration: 5 },
        { type: "objective", text: "巣箱2の蓋を開ける" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "lid-2", label: "巣箱2を開ける", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hive-2" }, volume: 0.6 },
        { type: "subtitle", text: "羽音が、一音ずつ高くなる。男の声の高さに。", duration: 5 },
        { type: "objective", text: "巣箱3の蓋を開ける" },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "h3",
      when: { type: "interact", target: "lid-3", label: "巣箱3を開ける", maxDistance: 3 },
      requires: ["h2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hive-3" }, volume: 0.6 },
        { type: "visible", target: "log", visible: false },
        { type: "visible", target: "log2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "羽音が言葉になった。『ひとり、ふたり、さんにん』点検簿の蜂数が、人に書き換わった。", duration: 5 },
        { type: "objective", text: "巣箱4の蓋を開ける" },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "h4",
      when: { type: "interact", target: "lid-4", label: "巣箱4を開ける", maxDistance: 3 },
      requires: ["h3"],
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "四つ目の巣箱の中から、同じ声が、あなたの名前を呼んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "keeper",
      when: { type: "after", trigger: "h4", delay: 8 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "keeper", visible: true },
        { type: "move", target: "keeper", to: [0, 0, 5.6], duration: 4 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "keeper", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["h4"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "keeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "巣箱の羽音",
          text: "「数え終わりましたね。では、あなたも一匹」\n翌朝、点検簿の蜂数の欄は『人』のまま、一つだけ数字が増えていた。\n五番目の巣箱が、小屋に増えていた。",
        },
      ],
    })),
  ],
};
