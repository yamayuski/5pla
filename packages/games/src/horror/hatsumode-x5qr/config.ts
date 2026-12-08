import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「初詣の列」の演出データ。
 * 提灯 group lan、賽銭箱の灯り group shrine、列の人数看板 num0〜3（切り替え）、鈴の看板 suzu（interact）、人影 q1〜q5 / back。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hatsumode-x5qr",
  title: "初詣の列",
  intro: [
    "年明けの午前零時。初詣の長い行列に、並んだ。",
    "参道は、提灯で赤く照らされている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 20] },
  fog: { color: [0.06, 0.03, 0.02], density: 0.016 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.3 },
        { type: "subtitle", text: "午前零時。初詣の行列に、並んだ。人が、おそろしく多い。", duration: 5 },
        { type: "objective", text: "行列を進んで、賽銭箱まで行く" },
      ],
    },
    {
      id: "q1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "visible", target: "q1", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.3 },
        { type: "subtitle", text: "前の人たちが、少しずつ、進んでいく。……後ろからも、息づかいが、近い。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "n1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "num0", visible: false },
        { type: "visible", target: "num1", visible: true },
        { type: "visible", target: "q2", visible: true },
        { type: "subtitle", text: "看板「列は、七十三名」。さっきは、百二十名だった。……前の人は、いつの間にか、いない。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "q-gone",
      when: { type: "lookAway", target: "q1", minAngleDeg: 65 },
      requires: ["q1"],
      actions: [
        { type: "visible", target: "q1", visible: false },
        { type: "visible", target: "q3", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "前の人影が、一人、いなくなった。後ろの息が、首筋に、触れる。", duration: 5 },
      ],
    },
    {
      id: "n2",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "num1", visible: false },
        { type: "visible", target: "num2", visible: true },
        { type: "visible", target: "q4", visible: true },
        { type: "subtitle", text: "看板「列は、二名」。あなたと、前の人だけ。……後ろの息づかいは、変わらない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "suzu",
      when: { type: "interact", target: "suzu", label: "鈴を鳴らす", maxDistance: 3 },
      requires: ["n2"],
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.9 },
        { type: "subtitle", text: "カラン、カラン。鈴を鳴らした。……後ろで、もうひとつ、鈴が鳴った。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "lan", on: false },
        { type: "visible", target: "num2", visible: false },
        { type: "visible", target: "num3", visible: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "参道の提灯が、一斉に、消えた。看板「後ろは、0名」。……それなのに、息づかいは、ある。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "賽銭箱の前へ" },
      ],
    },
    {
      id: "turn",
      when: { type: "time", at: 195 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "shrine", on: true },
        { type: "visible", target: "back", visible: true },
        { type: "face", target: "back" },
        { type: "visible", target: "q1", visible: false },
        { type: "visible", target: "q2", visible: false },
        { type: "visible", target: "q3", visible: false },
        { type: "visible", target: "q4", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "賽銭箱が赤く光った。振り向くと、後ろに、黒い服の人が、ずっと、立っていた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "back", maxAngleDeg: 22, maxDistance: 12 },
      requiresAny: ["turn"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "back" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "back" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "初詣の列",
          text: "翌朝、境内の記録には、年越しの参拝客は、三百二十名と書かれていた。\nあなたの名前は、後ろに並んでいた、一名の欄に、あった。",
        },
      ],
    })),
  ],
};
