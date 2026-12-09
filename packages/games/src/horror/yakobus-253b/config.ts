import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜行バス」の演出データ。
 * 車内灯 group bus、運転席灯 group head、カーテン curt1〜3（interact）、乗客 p1〜p3 / driver。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakobus-253b",
  title: "夜行バス",
  intro: [
    "消灯後の夜行バス。",
    "車体の揺れる音だけが続く。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.4, 10] },
  fog: { color: [0.02, 0.02, 0.05], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.35 },
        { type: "subtitle", text: "消灯後の夜行バス。トイレに立つ。", duration: 5 },
        { type: "objective", text: "通路を歩く" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "curt1", label: "カーテンの隙間を見る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "p1", visible: true },
        { type: "subtitle", text: "隙間から、寝顔が見えた。……目が、開いている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "board",
      when: { type: "look", target: "board", maxAngleDeg: 35, maxDistance: 10 },
      actions: [
        { type: "subtitle", text: "乗客：0名。……このバスには、あなたしか、乗っていないはずだった。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "p1", minAngleDeg: 65 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "p1", visible: false },
        { type: "visible", target: "p2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "停留所に止まる音。誰も降りないのに、座席の人数が、増えている。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 70 },
      unless: ["c1"],
      actions: [
        { type: "visible", target: "p1", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "バスが、停留所に止まった。ドアが、開く音。", duration: 5 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "curt2", label: "カーテンの隙間を見る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "p3", visible: true },
        { type: "subtitle", text: "二つ目の隙間。同じ顔が、こちらを、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "bus", on: false },
        { type: "lights", group: "head", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "driver", visible: true },
        { type: "face", target: "driver" },
        { type: "subtitle", text: "車内灯が落ちた。運転席のライトだけが点いている。運転手が、いつの間にか、こちらを向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "座席へ戻る" },
      ],
    },
    {
      id: "stop",
      when: { type: "time", at: 195 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "バスが急停車した。後ろの座席から、全員が、一斉に、立ち上がる音。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜行バス",
          text: "翌朝、終点の営業所で、無人のバスが見つかった。\n乗客名簿には、あなたの名前だけが、全停留所分、並んでいた。",
        },
      ],
    })),
  ],
};
