import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お迎えのない子」の演出データ。
 * 照明 group room、折り紙 ori-1〜5、人影 kid / mother、扉 entrance。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudo-ateh",
  title: "お迎えのない子",
  intro: [
    "学童保育の最後の当番。",
    "子どもは、一人だけ残っている。お迎えは、まだ来ない。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "学童の最後の当番。残っているのは、一人だけ。", duration: 5 },
        { type: "objective", text: "子どもの様子を見て、お迎えを待つ" },
      ],
    },
    {
      id: "r",
      when: { type: "interact", target: "roster", label: "名簿を確認する", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "今日の利用は一名。お迎え：母。……五時のはずが、今は、午前一時。", duration: 5 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "subtitle", text: "窓際の机で、子どもが、折り紙を折っている。顔は、見えない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 65 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "visible", target: "ori-2", visible: true },
        { type: "sound", sound: "rattle", at: { node: "ori-2" }, volume: 0.4 },
        { type: "subtitle", text: "目を離した間に、折り紙が、一つ増えた。", duration: 4 },
      ],
    },
    {
      id: "check-ori",
      when: { type: "interact", target: "ori-1", label: "折り紙を見る", maxDistance: 3 },
      requires: ["o1"],
      actions: [
        { type: "subtitle", text: "折り鶴。……その羽に、小さな字で、「だれか　かえして」。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "o2",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "visible", target: "ori-3", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "子どもが、また席にいる。折り紙は、三つ。", duration: 4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "o2-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 65 },
      requires: ["o2"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "visible", target: "ori-4", visible: true },
        { type: "sound", sound: "rattle", at: { node: "ori-4" }, volume: 0.4 },
        { type: "subtitle", text: "折り紙が、四つ。数えるたびに、あなたに近い場所に並んでいる。", duration: 5 },
      ],
    },
    {
      id: "board",
      when: { type: "interact", target: "board", label: "札を見る", maxDistance: 3 },
      requires: ["o1"],
      actions: [
        { type: "subtitle", text: "出席札　１、帰宅札　０。……出席札が、いつの間にか、二枚、裏返っている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。暗闇で、紙を折る音だけが、続く。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "mother",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mother", visible: true },
        { type: "visible", target: "ori-5", visible: true },
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.8 },
        { type: "subtitle", text: "入口に、お迎えの母親が立っている。扉が、閉まった。「うちの子を、返してください」。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "お迎えの対応をする" },
      ],
    },
    {
      id: "answer",
      when: { type: "interact", target: "board", label: "帰宅札を渡す", maxDistance: 3 },
      requires: ["mother"],
      unless: SCARES,
      actions: [
        { type: "move", target: "mother", to: [0, 0, 3.5], duration: 1.0 },
        { type: "sound", sound: "whisper", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "帰宅札を差し出した手を、ひやりと冷たい手が、掴んだ。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "mother", delay: 34 },
      unless: ["answer", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "mother", to: [0, 0, 3.5], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mother", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["answer", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mother" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mother" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お迎えのない子",
          text: "翌朝、学童の利用名簿には「一名」とだけ書かれていた。\n部屋の隅には、小さな折り紙の動物が、ずらりと、あなたの背丈の分だけ、並んでいた。",
        },
      ],
    })),
  ],
};
