import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「祭囃子の稽古」の演出データ。
 * 照明 group hut、太鼓 drum / shime-1〜3、笛 flute、人影 player1〜3、扉 entrance。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hayashi-goya-vklo",
  title: "祭囃子の稽古",
  intro: [
    "祭の前夜、無人の練習小屋で、太鼓の音を確認する。",
    "小屋に、人の気配はない。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "祭の前夜の練習小屋。無人のはずが、遠くから、太鼓の音が聞こえる。", duration: 5 },
        { type: "objective", text: "太鼓を確かめる" },
      ],
    },
    {
      id: "beat1",
      when: { type: "time", at: 20 },
      actions: [
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 0.5 },
        { type: "sound", sound: "heartbeat", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ドン……ドン……ドン。自分の鼓動と、同じ速さ。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shime-1", label: "締太鼓を叩く", maxDistance: 3 },
      requires: ["beat1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shime-1" }, volume: 0.7 },
        { type: "subtitle", text: "叩くと、奥の大太鼓が、一拍遅れて、返してくる。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "beat2",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 0.6 },
        { type: "sound", sound: "thud", at: { node: "shime-2" }, volume: 0.5 },
        { type: "visible", target: "player1", visible: true },
        { type: "subtitle", text: "ドン、ドドン。誰も叩いていないのに。太鼓の陰に、人影。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "player1", minAngleDeg: 65 },
      requires: ["beat2"],
      actions: [
        { type: "visible", target: "player1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shime-2", label: "締太鼓を叩く", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shime-2" }, volume: 0.8 },
        { type: "visible", target: "player2", visible: true },
        { type: "visible", target: "player3", visible: true },
        { type: "subtitle", text: "ドドン。叩き返す音が、あなたの鼓動より、少しだけ、速い。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "flute",
      when: { type: "interact", target: "flute", label: "笛を吹く", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "笛を吹くと、太鼓が、止んだ。……背後で、笛が、返した。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "fast",
      when: { type: "time", at: 150 },
      actions: [
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 0.9 },
        { type: "sound", sound: "heartbeat", at: "player", volume: 0.7 },
        { type: "shake", intensity: 0.02, duration: 2 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "鼓動が、太鼓に、引きずられていく。ドン、ドン、ドン、ドンドンドンドン……。", duration: 5 },
        { type: "heartbeat", bpm: 120 },
      ],
    },
    {
      id: "dark",
      when: { type: "after", trigger: "fast", delay: 5 },
      actions: [
        { type: "lights", group: "hut", on: false },
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 1.0 },
        { type: "subtitle", text: "灯りが落ちた。太鼓だけが、鳴り止まない。", duration: 4 },
        { type: "heartbeat", bpm: 130 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 4 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.8 },
        { type: "visible", target: "player1", visible: true },
        { type: "visible", target: "player2", visible: true },
        { type: "visible", target: "player3", visible: true },
        { type: "subtitle", text: "入口が、閉まった。三人の囃子方が、太鼓を囲んで、あなたを、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "大太鼓を叩いて、止める" },
      ],
    },
    {
      id: "drum",
      when: { type: "interact", target: "drum", label: "大太鼓を叩く", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 1.0 },
        { type: "move", target: "player3", to: [0, 0, 9.5], duration: 0.8 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "バチを振り下ろした瞬間、正面の人影の顔が、すぐ目の前に。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["drum", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "player3", to: [0, 0, 9.5], duration: 1.5 },
        { type: "sound", sound: "thud", at: { node: "drum" }, volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "player3", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["drum", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "player3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "player3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "祭囃子の稽古",
          text: "翌朝、祭の太鼓は、昨夜のうちに皮が裂けていた。\n中には、あなたの鼓動と同じ間隔で、小さな爪の跡が、びっしり並んでいた。",
        },
      ],
    })),
  ],
};
