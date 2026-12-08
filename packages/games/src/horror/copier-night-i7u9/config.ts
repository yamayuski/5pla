import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「残業」の演出データ。
 * 人感センサー風の照明 group a / b / c / hall と、歩いたあとに消えていく灯り（zone-N）。
 * 複合機 copier（調べて紙を取る）、エレベーターの扉 elev-door・階数表示 elev-ind・かごの灯り group cab・中の colleague、
 * 隣席の人影 desker。フック：printSheet。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "copier-night-i7u9",
  title: "残業",
  intro: [
    "十三階のオフィスに、残っているのは自分だけ。時計は二十三時四十八分。",
    "最終退室のとき、照明は人感センサーで自動的に消える。……消えるのは、人のいない場所から。",
  ],
  spawn: { position: [0, 1.6, 1.4], lookAt: [0, 1.5, 12] },
  fog: { color: [0.02, 0.025, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.85, 0.9, 1] },
  flashlight: { enabled: false, intensity: 0.55, angleDeg: 42, range: 13, color: [0.95, 0.98, 1] },
  walkSpeed: 0.09,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "キーボードの音も、空調の音もしない。エレベーターで帰ろう。", duration: 5 },
        { type: "objective", text: "エレベーターホールまで行って帰る" },
      ],
    },
    // 歩いたあとの照明が、順に消えていく
    { id: "zone-a", when: { type: "zone", center: [0, 1.6, 6], radius: 2.5 }, actions: [{ type: "lights", group: "a", on: false }, { type: "sound", sound: "thud", at: "behind", volume: 0.4 }] },
    { id: "zone-b", when: { type: "zone", center: [0, 1.6, 11], radius: 2.5 }, actions: [{ type: "lights", group: "b", on: false }, { type: "subtitle", text: "背後の灯りが、一列ずつ落ちていく。センサーは、何に反応している？", duration: 5 }, { type: "heartbeat", bpm: 74 }] },
    { id: "zone-c", when: { type: "zone", center: [0, 1.6, 16], radius: 2.5 }, actions: [{ type: "lights", group: "c", on: false }, { type: "sound", sound: "step", at: "behind", volume: 0.5 }] },
    // ---- 小さな異変 ----
    {
      id: "copier-run",
      when: { type: "time", at: 55 },
      actions: [
        { type: "custom", name: "printSheet" },
        { type: "subtitle", text: "奥の複合機が、誰も操作していないのに、紙を吐き出し始めた。", duration: 5 },
        { type: "objective", text: "複合機の紙を確かめる" },
      ],
    },
    {
      id: "copier-take",
      when: { type: "interact", target: "copier", label: "紙を取る", maxDistance: 2.4 },
      requires: ["copier-run"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "copier" }, volume: 0.5 },
        { type: "subtitle", text: "一枚目は、自席の写真。二枚目は、今いる通路。どれも、少し高い位置から撮られている。", duration: 7 },
        { type: "heartbeat", bpm: 84 },
        { type: "objective", text: "エレベーターホールまで行って帰る" },
      ],
    },
    {
      id: "phone",
      when: { type: "time", at: 110 },
      actions: [
        { type: "sound", sound: "phone", at: [-2.6, 1, 8], volume: 0.9 },
        { type: "subtitle", text: "誰もいない島の電話が鳴る。ディスプレイには自分の内線番号。", duration: 5 },
      ],
    },
    {
      id: "desker-show",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "desker", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "sound", sound: "rattle", at: { node: "desker" }, volume: 0.6 },
        { type: "subtitle", text: "隣の島で、誰かがキーボードを叩いている。姿勢の悪い背中。顔は、画面の方を向いたまま。", duration: 6 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "desker-gone",
      when: { type: "lookAway", target: "desker", minAngleDeg: 70 },
      requires: ["desker-show"],
      actions: [{ type: "visible", target: "desker", visible: false }, { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 }],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "blackout",
      when: { type: "time", at: 200 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "lights", group: "a", on: false },
        { type: "lights", group: "b", on: false },
        { type: "lights", group: "c", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.7 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 105 },
        { type: "subtitle", text: "非常灯だけが残った。ホールの階数表示は「B2」のまま。なのに、かごが昇ってくる音がする。", duration: 6 },
        { type: "objective", text: "エレベーターの前で待つ" },
      ],
    },
    {
      id: "elev-open",
      when: { type: "after", trigger: "blackout", delay: 28 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "elev-ind" }, volume: 0.9 },
        { type: "door", door: "elev-door", state: "unlock" },
        { type: "door", door: "elev-door", state: "open" },
        { type: "lights", group: "cab", on: true },
        { type: "visible", target: "colleague", visible: true },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "チン。十三階。開いたかごの中に、すでに誰かが乗っている。", duration: 5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "colleague", maxAngleDeg: 22, maxDistance: 14 },
      requires: ["elev-open"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "colleague" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "colleague", visible: true }, { type: "jumpscare", figure: "colleague" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "残業",
          text: "翌朝、始業前の防犯カメラには、複合機の前で一時間立ち尽くす社員の背中が映っていた。\nその背中の後ろにもう一人、同じ服の誰かが、ぴたりと重なっていた。",
        },
      ],
    })),
  ],
};
