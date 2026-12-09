import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「視力検査」の演出データ。
 * 暗室の灯り group dark、視力表の灯り group chart、視力表 chart0〜3（切り替え）、読み上げの看板 read（interact）、扉 exit、人影 doctor / behind / front。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiryoku-t7qa",
  title: "視力検査",
  intro: [
    "眼科の暗室で、視力検査を受ける。",
    "「上の行から、順に、読んでください」",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 7] },
  fog: { color: [0.02, 0.02, 0.04], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.15 },
        { type: "subtitle", text: "眼科の暗室。「視力表を、上から読み上げてください」と、声がした。", duration: 5 },
        { type: "objective", text: "視力表を読み上げる" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "read", label: "読み上げる", maxDistance: 3 },
      unless: ["r2"],
      actions: [
        { type: "visible", target: "chart0", visible: false },
        { type: "visible", target: "chart1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "上の行を、読む。……読み終えた瞬間、文字が、ひらがなに、変わっている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 50 },
      unless: ["r1"],
      actions: [
        { type: "visible", target: "chart0", visible: false },
        { type: "visible", target: "chart1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "視力表の文字が、勝手に、ひらがなに変わった。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "doc-on",
      when: { type: "time", at: 85 },
      actions: [
        { type: "visible", target: "doctor", visible: true },
        { type: "subtitle", text: "部屋の隅に、検査員が立っている。視力表ではなく、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "doc-gone",
      when: { type: "lookAway", target: "doctor", minAngleDeg: 65 },
      requires: ["doc-on"],
      actions: [
        { type: "visible", target: "doctor", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "read", label: "読み上げる", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "chart1", visible: false },
        { type: "visible", target: "chart2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "「こちらをみる、うしろにいる、ずっとまえから」。……読み上げた声が、背後からも、重なって聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "visible", target: "behind", visible: true },
      ],
    },
    {
      id: "auto2",
      when: { type: "time", at: 130 },
      unless: ["r2"],
      actions: [
        { type: "visible", target: "chart1", visible: false },
        { type: "visible", target: "chart2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "文字が、また変わった。「うしろにいる」", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "bh-gone",
      when: { type: "lookAway", target: "behind", minAngleDeg: 65 },
      requires: ["r2"],
      actions: [
        { type: "visible", target: "behind", visible: false },
        { type: "lights", group: "dark", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "door", door: "exit", state: "lock" },
        { type: "visible", target: "chart2", visible: false },
        { type: "visible", target: "chart3", visible: true },
        { type: "lights", group: "chart", on: true },
        { type: "lights", group: "dark", on: false },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "最後の行。「あなたのなまえは」。……続きを、読み上げてください、と、声がした。", duration: 5 },
        { type: "drone", level: 0.25 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "読み上げる" },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "read", label: "名前を読み上げる", maxDistance: 3 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "chart", on: false },
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "front", visible: true },
        { type: "face", target: "front" },
        { type: "sound", sound: "whisper", at: { node: "front" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "読み上げた名前に、返事があった。視力表の前に、誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "r3-auto",
      when: { type: "after", trigger: "lock", delay: 36 },
      unless: ["r3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "chart", on: false },
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "front", visible: true },
        { type: "face", target: "front" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "視力表の灯りが消え、前に誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "front", maxAngleDeg: 22, maxDistance: 12 },
      requiresAny: ["r3", "r3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "視力検査",
          text: "カルテには、今日の検査結果が、書かれていた。「両眼 視力 異常なし。後ろの方、ずっと見えている」\n暗室に、椅子は、二つあった。",
        },
      ],
    })),
  ],
};
