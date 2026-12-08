import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「半紙の三文字目」の演出データ。
 * 照明 group room、半紙 paper-1〜4、硯 inkstone、人影 sensei / student、扉 entrance。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shodo-jba8",
  title: "半紙の三文字目",
  intro: [
    "書道教室の夜練。お手本の三文字を、何枚も書く。",
    "半紙は、書いたら、裏返す決まり。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 7] },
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
        { type: "subtitle", text: "書道教室の夜練。お手本の三文字を、何枚も書く。", duration: 5 },
        { type: "objective", text: "お手本を見ながら、半紙に書く" },
      ],
    },
    {
      id: "model",
      when: { type: "interact", target: "model", label: "お手本を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『静　夜　帰』。……三文字目は、いつもの手本より、墨が濃い。", duration: 5 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "paper-1", label: "書いた紙を見る", maxDistance: 3 },
      requires: ["model"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "paper-1" }, volume: 0.4 },
        { type: "subtitle", text: "一枚目。三文字目の払いが、少し、右へ流れている。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "paper-2", label: "書いた紙を見る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "paper-2" }, volume: 0.4 },
        { type: "subtitle", text: "二枚目。さっき書いたはずの『帰』が、にじんでいる。", duration: 4 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "p3-show",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "paper-3", visible: true },
        { type: "sound", sound: "whisper", at: { node: "paper-3" }, volume: 0.4 },
        { type: "subtitle", text: "書いた覚えのない三枚目。三文字目に、「に」が、書き足されている。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "student",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "student", visible: true },
        { type: "subtitle", text: "隣の席に、人がいる。静かに、筆を動かしている。……音が、しない。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "student-gone",
      when: { type: "lookAway", target: "student", minAngleDeg: 65 },
      requires: ["student"],
      actions: [
        { type: "visible", target: "student", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "p4-show",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "paper-4", visible: true },
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "四枚目。『帰らない』。……灯りが、落ちた。硯の墨が、ひとりで、波打っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "p4-show", delay: 5 },
      actions: [
        { type: "lights", group: "room", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei", visible: true },
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "上座に、先生が座っている。入口が、閉まった。筆を、こちらへ、差し出している。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "先生の筆を受け取る" },
      ],
    },
    {
      id: "take",
      when: { type: "interact", target: "inkstone", label: "筆を受け取る", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "sensei", to: [0, 0, 7.8], duration: 1.0 },
        { type: "sound", sound: "whisper", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "筆を受け取った手を、墨で濡れた手が、上から、握った。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["take", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "sensei", to: [0, 0, 7.8], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["take", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "半紙の三文字目",
          text: "翌朝、教室の半紙には、あなたの字で、同じ三文字が、びっしり、書き連ねてあった。\n三文字目だけ、すべて、墨が乾いていなかった。",
        },
      ],
    })),
  ],
};
