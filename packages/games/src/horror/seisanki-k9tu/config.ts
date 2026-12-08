import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「精算機」の演出データ。
 * 駐車場灯 group lot、精算機の表示 fee0〜fee3（切り替え）と精算の看板 pay（interact）、人影 d1〜d3 / dead。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seisanki-k9tu",
  title: "精算機",
  intro: [
    "住宅街のコインパーキング。帰りに車を出そうとして、精算機の前に立つ。",
    "他に、人影はない。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 10] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.008 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "住宅街のコインパーキング。自分の車を出そうとして、精算機の前に来た。", duration: 5 },
        { type: "objective", text: "精算機で、料金を払う" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "pay", label: "精算する", maxDistance: 3 },
      unless: ["p2"],
      actions: [
        { type: "visible", target: "fee0", visible: false },
        { type: "visible", target: "fee1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "駐車日数、三日。……今朝、停めたばかりのはず。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
        { type: "visible", target: "d1", visible: true },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 45 },
      unless: ["p1"],
      actions: [
        { type: "visible", target: "fee0", visible: false },
        { type: "visible", target: "fee1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "精算機の表示が、勝手に、日数に変わった。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
        { type: "visible", target: "d1", visible: true },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "d1", minAngleDeg: 65 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "d1", visible: false },
        { type: "visible", target: "d2", visible: true },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "隣の車の中の人影が、反対側の車に、移っている。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "pay", label: "精算する", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "fee1", visible: false },
        { type: "visible", target: "fee2", visible: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "subtitle", text: "四十日。三万二千円。……硬貨を入れる前から、投入口が、中から、押し返してくる。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "visible", target: "d3", visible: true },
      ],
    },
    {
      id: "d3-gone",
      when: { type: "lookAway", target: "d3", minAngleDeg: 65 },
      requires: ["p2"],
      actions: [
        { type: "visible", target: "d3", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lot", on: false },
        { type: "visible", target: "fee2", visible: false },
        { type: "visible", target: "fee3", visible: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "街灯が落ちた。精算機の画面だけが、「お支払いは、あなた」と、光っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "精算機に、向き合う" },
      ],
    },
    {
      id: "dead",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "dead", visible: true },
        { type: "face", target: "dead" },
        { type: "sound", sound: "whisper", at: { node: "dead" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "精算機の脇に、運転手らしき人が、立っている。窓の中に、ずっと、いた人だ。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dead", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["dead"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dead" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dead" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "精算機",
          text: "翌朝、コインパーキングの管理会社は言った。一番手前の枠は、三年前から、契約がない、と。\n精算機の履歴には、あなたの車のナンバーが、毎日、記録されていた。",
        },
      ],
    })),
  ],
};
