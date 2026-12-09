import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「打ちっぱなしの球拾い」の演出データ。
 * 供給機 dispenser → bay-3 → net → lesson の interact 連鎖、zone 発火の転がるボール、人影 caddie / swing、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "uchippa-tamahiroi-kb9g",
  title: "打ちっぱなしの球拾い",
  intro: [
    "閉店後の打ちっぱなし。",
    "遠くで、国道の音。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.03, 0.05, 0.04], density: 0.013 },
  ambient: { intensity: 0.17, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉店後の打ちっぱなし。球拾いのカートを押して、打席を、一つずつ回る。", duration: 5 },
        { type: "objective", text: "ボール供給機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dispenser", label: "ボール供給機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dispenser" }, volume: 0.6 },
        { type: "subtitle", text: "供給機に、勝手に、ボールが、落ちる。全部に、同じ、指の跡。", duration: 5 },
        { type: "objective", text: "打席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bay-3", label: "打席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bay-3" }, volume: 0.6 },
        { type: "subtitle", text: "三番打席。ティーに、乗った、ボールの、表面に、目が、描いてある。", duration: 5 },
        { type: "objective", text: "ネットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "net", label: "ネットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "net" }, volume: 0.6 },
        { type: "subtitle", text: "ネットに、ボールが、突き刺さる音。穴が、空く。向こう側から、誰かの、息。", duration: 5 },
        { type: "objective", text: "レッスン表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lesson", label: "レッスン表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "lesson" }, volume: 0.6 },
        { type: "subtitle", text: "今夜のレッスン生。一名。受付済み。名前は、あなた。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "打席の、ボールが、一斉に、転がり出した。足元で、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "caddie", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ネットの前に、白いウェアの人影。クラブを、構えたまま、止まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "caddie", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "caddie", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "swing", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗いフェアウェイから、ボールを、打つ音。その音と一緒に、黒い影が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "swing", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "swing", visible: false },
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
        { type: "lights", group: "golf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "照明塔が、一本ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "golf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "swing", visible: true },
        { type: "move", target: "swing", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "swing", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swing" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 327 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swing" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "打ちっぱなしの球拾い",
          text: "「ナイスショット」\n翌朝、練習場のボールの山の中から、ひとつだけ、体温のある、まだ温かい、ボールが見つかった。人の目の形をしていた。",
        },
      ],
    })),
  ],
};
