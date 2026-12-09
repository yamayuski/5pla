import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜中のトイレ」の演出データ。
 * 廊下灯 group hall、トイレの灯り group wc、トイレと自室の看板 toilet / my-room（interact）、襖の隙間 gap-1〜3、人影 peek / end。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jikka-x2bw",
  title: "夜中のトイレ",
  intro: [
    "帰省した実家の夜。夜中に、トイレに起きた。",
    "廊下の電気は、豆電球ひとつ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.03, 0.02], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "帰省した実家の夜。トイレに、起きた。廊下の電気は、小さな豆電球だけ。", duration: 5 },
        { type: "objective", text: "廊下の突き当たりのトイレへ行く" },
      ],
    },
    {
      id: "go",
      when: { type: "interact", target: "toilet", label: "トイレに入る", maxDistance: 3 },
      unless: ["back"],
      actions: [
        { type: "door", door: "toilet-door", state: "unlock" },
        { type: "door", door: "toilet-door", state: "open" },
        { type: "lights", group: "wc", on: true },
        { type: "sound", sound: "creak", at: { node: "toilet-door" }, volume: 0.5 },
        { type: "subtitle", text: "用を足す。……廊下で、襖の、擦れる音。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
        { type: "objective", text: "部屋に戻る" },
      ],
    },
    {
      id: "auto-go",
      when: { type: "time", at: 30 },
      unless: ["go"],
      actions: [
        { type: "door", door: "toilet-door", state: "unlock" },
        { type: "door", door: "toilet-door", state: "open" },
        { type: "lights", group: "wc", on: true },
        { type: "subtitle", text: "トイレの戸が、ひとりでに開いた。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
        { type: "objective", text: "部屋に戻る" },
      ],
    },
    {
      id: "gap1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "gap-1", visible: true },
        { type: "sound", sound: "creak", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "帰り道。仏間の襖が、一枚だけ、細く開いている。行きは、確かに閉まっていた。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "peek",
      when: { type: "look", target: "gap-1", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["gap1"],
      actions: [
        { type: "visible", target: "peek", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "隙間の奥から、目が、こちらを、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "peek-gone",
      when: { type: "lookAway", target: "peek", minAngleDeg: 65 },
      requires: ["peek"],
      actions: [
        { type: "visible", target: "peek", visible: false },
        { type: "visible", target: "gap-1", visible: false },
        { type: "visible", target: "gap-2", visible: true },
        { type: "sound", sound: "creak", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "今度は、客間の襖が、開いている。", duration: 5 },
      ],
    },
    {
      id: "gap3",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "gap-3", visible: true },
        { type: "visible", target: "gap-2", visible: true },
        { type: "lights", group: "hall", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "knock", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "三つの襖が、全部、細く開いた。廊下の電気が、落ちた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 112 },
        { type: "objective", text: "自分の部屋まで戻る" },
      ],
    },
    {
      id: "back",
      when: { type: "interact", target: "my-room", label: "自分の部屋に戻る", maxDistance: 3 },
      requires: ["gap3"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "end", visible: true },
        { type: "face", target: "end" },
        { type: "sound", sound: "whisper", at: { node: "end" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "戸を開けると、布団の上に、赤い服の人が、座っている。ずっと、あなたの帰りを、待っていたように。", duration: 5 },
      ],
    },
    {
      id: "back-auto",
      when: { type: "time", at: 200 },
      unless: ["back", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "end", visible: true },
        { type: "face", target: "end" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "自分の部屋の戸が、内側から、開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "end", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["back", "back-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "end" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "end" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜中のトイレ",
          text: "翌朝、母は言った。昨夜、二階には、誰も上がっていない、と。\n仏間の襖の隙間には、今も、子どもの手の跡が、小さく、ついている。",
        },
      ],
    })),
  ],
};
