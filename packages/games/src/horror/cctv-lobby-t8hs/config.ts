import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「見回り」の演出データ。
 * 管理人室の灯り group office、ロビー灯 group lobby、エレベーター灯 group elev・表示 elev-ind、
 * モニター monitor-a / b / c（人影の数が変わる）、ロビーの lobby-fig、管理人室の隅の behind-fig、戸 office-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "cctv-lobby-t8hs",
  title: "見回り",
  intro: [
    "夜間の管理人室。モニターに映る人の数を数えるのが、今夜の仕事だ。",
    "壁の貼り紙。「数が合わないときは、見ないこと」。……どういう意味だろう。",
  ],
  spawn: { position: [0.4, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.025, 0.025, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.95, 0.9, 0.85] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 10, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "窓の向こうの無人のロビーと、東の壁のモニター。どちらも、異常なし。", duration: 5 },
        { type: "objective", text: "モニターとロビーを見比べて、人の数を確かめる" },
      ],
    },
    {
      id: "rules-read",
      when: { type: "look", target: "rules", maxAngleDeg: 20, maxDistance: 4 },
      actions: [{ type: "subtitle", text: "「モニターに映る人を数えること」。……映っていなければ、ゼロでいいはずだ。", duration: 5 }],
    },
    // ---- 小さな異変 ----
    {
      id: "mon-b",
      when: { type: "time", at: 55 },
      actions: [
        { type: "visible", target: "monitor-a", visible: false },
        { type: "visible", target: "monitor-b", visible: true },
        { type: "custom", name: "monitorNoise" },
        { type: "subtitle", text: "モニターの表示が変わった。ロビーに「人影 1」。窓の外には、誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "lobby-show",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "lobby-fig", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の向こう、ロビーの真ん中に、本当に人が立っている。モニターは「人影 1」のまま。", duration: 6 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "lobby-seen",
      when: { type: "look", target: "lobby-fig", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["lobby-show"],
      actions: [{ type: "sound", sound: "whisper", at: { node: "lobby-fig" }, volume: 0.4 }],
    },
    {
      id: "lobby-near",
      when: { type: "lookAway", target: "lobby-fig", minAngleDeg: 60 },
      requires: ["lobby-seen"],
      actions: [
        { type: "move", target: "lobby-fig", to: [0, 0, 5.3], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離した隙に、窓のすぐ向こうまで来ていた。", duration: 4 },
      ],
    },
    {
      id: "elev-call",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lobby", on: false },
        { type: "visible", target: "lobby-fig", visible: false },
        { type: "sound", sound: "chime", at: [0, 2.5, 14], volume: 0.8 },
        { type: "subtitle", text: "ロビーの灯りが落ち、エレベーターが到着した。扉は開かない。", duration: 5 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "mon-c",
      when: { type: "time", at: 195 },
      actions: [
        { type: "visible", target: "monitor-b", visible: false },
        { type: "visible", target: "monitor-c", visible: true },
        { type: "custom", name: "monitorNoise" },
        { type: "door", door: "office-door", state: "slam" },
        { type: "door", door: "office-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "office", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "戸が閉まり、灯りが落ちた。モニターの表示は「CAM4 管理人室  人影 2」。……自分と、もう一人。", duration: 7 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "behind-show",
      when: { type: "after", trigger: "mon-c", delay: 9 },
      actions: [
        { type: "visible", target: "behind-fig", visible: true },
        { type: "sound", sound: "breath", at: { node: "behind-fig" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "背後の隅で、息づかい。貼り紙の意味が、いまわかった。見てはいけなかったのだ。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "behind-fig", maxAngleDeg: 25, maxDistance: 8 },
      requires: ["behind-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "behind-fig" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "behind-fig", visible: true }, { type: "jumpscare", figure: "behind-fig" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "見回り",
          text: "翌朝、日勤の管理人は、無人の管理人室の防犯カメラ映像に、夜通し椅子に座る背中を見た。\n背中は一つ。その後ろに立つ影は、朝までずっと、同じ場所を動かなかった。",
        },
      ],
    })),
  ],
};
