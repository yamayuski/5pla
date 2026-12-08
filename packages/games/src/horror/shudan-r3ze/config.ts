import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「集団登校」の演出データ。
 * 霧灯 group mist、校門灯 group gate、曲がり角看板 corner1〜3（interact）、人影 k1〜k6 / teacher。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shudan-r3ze",
  title: "集団登校",
  intro: [
    "朝霧の通学路。集団登校の、最後尾につく。",
    "班は、七人のはず。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 20] },
  fog: { color: [0.1, 0.11, 0.12], density: 0.03 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.15 },
        { type: "subtitle", text: "朝霧の通学路。集団登校の、最後尾。班は、七人。", duration: 5 },
        { type: "objective", text: "列についていって、校門まで行く" },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 10 },
      actions: [
        { type: "visible", target: "k1", visible: true },
        { type: "visible", target: "k2", visible: true },
        { type: "visible", target: "k3", visible: true },
        { type: "subtitle", text: "前に、子どもたちの背中。黄色い帽子が、三つ、霧に浮かんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 64 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "corner1", label: "列についていく", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "visible", target: "k4", visible: true },
        { type: "visible", target: "k5", visible: true },
        { type: "subtitle", text: "最初の角。列の人数を数える。前に、五人。……七人のはず。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "k-away",
      when: { type: "lookAway", target: "k1", minAngleDeg: 65 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "k1", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "前の子が、一人、見えない。後ろから、小さな足音が、一つ、増えた。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 55 },
      unless: ["c1"],
      actions: [
        { type: "visible", target: "k4", visible: true },
        { type: "subtitle", text: "列の前の背中が、一人ずつ、霧に溶けている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "corner2", label: "列についていく", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "visible", target: "k6", visible: true },
        { type: "subtitle", text: "二つ目の角。前は、三人。後ろから、足音が、五人分、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "mist", on: false },
        { type: "fog", density: 0.09, duration: 5 },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "霧が濃くなり、街灯が消えた。前の子どもたちは、全員、立ち止まった。ゆっくり、振り向く。", duration: 5 },
        { type: "face", target: "k1" },
        { type: "face", target: "k2" },
        { type: "face", target: "k3" },
        { type: "face", target: "k4" },
        { type: "face", target: "k5" },
        { type: "face", target: "k6" },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "校門へ" },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "corner3", label: "最後の角を曲がる", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "gate", on: true },
        { type: "visible", target: "teacher", visible: true },
        { type: "face", target: "teacher" },
        { type: "sound", sound: "whisper", at: { node: "teacher" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "校門に灯りが点いた。先生が立っている。「そろいましたね。……七人。いえ、もう、ひとり」", duration: 5 },
      ],
    },
    {
      id: "c3-auto",
      when: { type: "time", at: 205 },
      unless: ["c3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "gate", on: true },
        { type: "visible", target: "teacher", visible: true },
        { type: "face", target: "teacher" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "校門の前に、先生が立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "teacher", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["c3", "c3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "teacher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "集団登校",
          text: "その日の出席簿には、七人の班に、七人の欠席が、記録されていた。\n班の名簿の最後に、あなたの名前が、小学生の字で、書き足されていた。",
        },
      ],
    })),
  ],
};
