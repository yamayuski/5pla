import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「下水道点検」の演出データ。
 * 点検バルブ valve-1〜3（調べる）、水位表示 level-gauge / level-gauge-b、入口の戻れなくなる蓋 hatch、出口の梯子 ladder-out（調べる）、
 * 水路の diver、通路の crawler、灯り group tunnel。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const valve = (n: number, text: string, acts: Array<Record<string, unknown>>) => ({
  id: `valve-${n}`,
  when: { type: "interact" as const, target: `valve-${n}`, label: "バルブを確認する", maxDistance: 2.2 },
  ...(n > 1 ? { requiresAny: [`valve-${n - 1}`, `valve-${n - 1}-auto`] } : {}),
  unless: [`valve-${n}-auto`, ...SCARES],
  actions: [
    { type: "sound" as const, sound: "rattle" as const, at: { node: `valve-${n}` }, volume: 0.6 },
    ...(acts as never[]),
    { type: "subtitle" as const, text, duration: 6 },
  ],
});
const valveAuto = (n: number, at: number, text: string) => ({
  id: `valve-${n}-auto`,
  when: { type: "time" as const, at },
  ...(n > 1 ? { requiresAny: [`valve-${n - 1}`, `valve-${n - 1}-auto`] } : {}),
  unless: [`valve-${n}`, ...SCARES],
  actions: [{ type: "sound" as const, sound: "rattle" as const, at: { node: `valve-${n}` }, volume: 0.6 }, { type: "subtitle" as const, text, duration: 6 }],
});

export const config: HorrorConfig = {
  slug: "sewer-inspection-h5nd",
  title: "下水道点検",
  intro: [
    "市の下水道の定期点検。相棒が先にマンホールへ降り、自分は後から続いた。",
    "無線は、さっきから雑音ばかりで、相棒の声が聞こえない。",
  ],
  spawn: { position: [1.4, 1.6, 1.4], lookAt: [0, 1.3, 15] },
  fog: { color: [0.03, 0.04, 0.03], density: 0.03 },
  ambient: { intensity: 0.07, color: [0.8, 0.9, 0.8] },
  flashlight: { enabled: true, intensity: 0.6, angleDeg: 40, range: 13, color: [1, 0.96, 0.85] },
  walkSpeed: 0.08,
  droneLevel: 0.06,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
        { type: "sound", sound: "static", at: "player", volume: 0.3 },
        { type: "subtitle", text: "水の流れる音が、通路の奥で反響している。バルブを三か所、確認して回る。", duration: 5 },
        { type: "objective", text: "バルブ1〜3を順に確認して、奥の出口へ（E）" },
      ],
    },
    valve(1, "バルブ1、異常なし。水位は28センチ。……水路の流れが、ほんの少し、逆向きに見える。", [{ type: "heartbeat", bpm: 72 }]),
    valveAuto(1, 55, "バルブ1の点検札が風もないのに揺れた。水位は28センチ。水の流れが、逆向きに見える。"),
    {
      id: "radio",
      when: { type: "time", at: 90 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.7 },
        { type: "sound", sound: "whisper", at: "player", volume: 0.6 },
        { type: "subtitle", text: "無線「……こちら……水路を、見ないで……下を……」相棒の声だ。ひどく、濡れた声。", duration: 7 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    valve(2, "バルブ2。ハンドルが濡れている。ここだけ、誰かが、さっき触ったように。", [{ type: "heartbeat", bpm: 90 }]),
    valveAuto(2, 130, "バルブ2のハンドルが、ひとりでに半回転した。水路から、ぽちゃ、と音。"),
    {
      id: "diver-show",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "diver", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "sound", sound: "drip", at: { node: "diver" }, volume: 0.9 },
        { type: "subtitle", text: "水路の奥、膝まで水に浸かって、作業服の人が立っている。相棒の服だ。顔が、こちらを向いたまま。", duration: 7 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "diver-seen",
      when: { type: "look", target: "diver", maxAngleDeg: 18, maxDistance: 22 },
      requires: ["diver-show"],
      actions: [{ type: "sound", sound: "breath", at: { node: "diver" }, volume: 0.5 }],
    },
    {
      id: "diver-near",
      when: { type: "lookAway", target: "diver", minAngleDeg: 60 },
      requires: ["diver-seen"],
      unless: SCARES,
      actions: [
        { type: "move", target: "diver", to: [0, -0.6, 24], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離すたび、水の中の人が、十メートルずつ近づいてくる。", duration: 4 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "hatch-shut",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "hatch", state: "slam" },
        { type: "door", door: "hatch", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 3, 1.5], volume: 1 },
        { type: "sound", sound: "rumble", at: [0, 0, 5], volume: 1 },
        { type: "visible", target: "level-gauge", visible: false },
        { type: "visible", target: "level-gauge-b", visible: true },
        { type: "lights", group: "tunnel", on: false },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.03, duration: 1.2 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "入口のマンホールの蓋が、地上から閉められた。水位計は「130センチ」。水が、足元の通路まで、せり上がってくる。", duration: 7 },
        { type: "objective", text: "奥の出口の梯子へ急ぐ" },
      ],
    },
    {
      id: "crawler-show",
      when: { type: "after", trigger: "hatch-shut", delay: 9 },
      actions: [
        { type: "visible", target: "crawler", visible: true },
        { type: "move", target: "crawler", to: [-1.5, 0, 26], duration: 18 },
        { type: "sound", sound: "breath", at: { node: "crawler" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "出口の梯子の下に、四つん這いの人影。濡れた手を、一歩ずつ、通路についてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "crawler", maxAngleDeg: 20, maxDistance: 12 },
      requires: ["crawler-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "crawler" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "crawler", visible: true }, { type: "jumpscare", figure: "crawler" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "下水道点検",
          text: "翌朝、下水道局の点検記録には、「入坑二名・地上確認一名」と記された。\n相棒は三日前から、同じ幹線のバルブの前に、ずっと立ち尽くしていたという。",
        },
      ],
    })),
  ],
};
