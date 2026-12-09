import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「宅配ロッカー」の演出データ。
 * エントランス灯 group ent、赤灯 group lock、ロッカー locker1〜3（interact）、オートロック auto、人影 visitor / courier。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takuhai-locker-mim0",
  title: "宅配ロッカー",
  intro: [
    "深夜、宅配ロッカーの通知。",
    "エントランスまで降りてきた。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 10] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜、宅配ロッカーに荷物が届いた通知。マンションのエントランスまで降りてきた。", duration: 5 },
        { type: "objective", text: "ロッカーから荷物を受け取る" },
      ],
    },
    {
      id: "auto",
      when: { type: "look", target: "auto", maxAngleDeg: 35, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "オートロック画面。来訪者：1名。……玄関のほうに、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "locker1", label: "荷物を取り出す", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "subtitle", text: "箱は空だった。底に、濡れた足跡。……あなたの部屋番号の、メモ。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "memo",
      when: { type: "look", target: "memo", maxAngleDeg: 35, maxDistance: 8 },
      requires: ["l1"],
      actions: [
        { type: "subtitle", text: "現在位置：玄関前。……何の、位置だろう。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "l2",
      when: { type: "interact", target: "locker2", label: "荷物を取り出す", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.5 },
        { type: "visible", target: "visitor", visible: true },
        { type: "subtitle", text: "二つ目。メモ：現在位置、エントランス。ガラス戸の外に、人が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "v-gone",
      when: { type: "lookAway", target: "visitor", minAngleDeg: 75 },
      requires: ["l2"],
      actions: [
        { type: "visible", target: "visitor", visible: false },
        { type: "sound", sound: "knock", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "振り向くと、ガラス戸の外は、空。ドアを、コンコン、と叩く音。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["l1"],
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "エレベーターが、一階に、着く音。降りてくる人は、いない。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "ent", on: false },
        { type: "lights", group: "lock", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "courier", visible: true },
        { type: "face", target: "courier" },
        { type: "subtitle", text: "エントランスの照明が落ち、ロッカーだけが赤く光った。ロッカーの前に、配達員の格好の人影。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "エレベーターへ向かう" },
      ],
    },
    {
      id: "all",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "courier" },
        { type: "sound", sound: "slam", at: "player", volume: 1.0 },
        { type: "shake", intensity: 0.06, duration: 1.5 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "全部のロッカーの扉が、いっせいに、中から、開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "courier", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "courier" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "courier" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "宅配ロッカー",
          text: "翌朝、管理会社は言った。「このロッカーは、使われていません」。\nあなたの部屋の玄関前に、濡れた足跡のついた箱が、置かれていた。",
        },
      ],
    })),
  ],
};
