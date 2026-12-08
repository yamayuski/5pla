import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人カメラ」の演出データ。
 * 自動撮影カメラ cam-1〜3（調べて写真を確認）、液晶 screen-N / screen-N-b、林道ゲート forest-gate、作業灯 group trail、人影 stalker。
 * chk-N は確認、auto-N は確認しなかったとき時間で進む分。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const check = (n: number, text: string) => ({
  id: `chk-${n}`,
  when: { type: "interact" as const, target: `cam-${n}`, label: "写真を確認する", maxDistance: 2.2 },
  ...(n > 1 ? { requiresAny: [`chk-${n - 1}`, `auto-${n - 1}`] } : {}),
  unless: [`auto-${n}`, ...SCARES],
  actions: [
    { type: "visible" as const, target: `screen-${n}`, visible: false },
    { type: "visible" as const, target: `screen-${n}-b`, visible: true },
    { type: "sound" as const, sound: "chime" as const, at: { node: `cam-${n}` }, volume: 0.5 },
    { type: "heartbeat" as const, bpm: 70 + n * 12 },
    { type: "subtitle" as const, text, duration: 6 },
  ],
});
const auto = (n: number, at: number, text: string) => ({
  id: `auto-${n}`,
  when: { type: "time" as const, at },
  ...(n > 1 ? { requiresAny: [`chk-${n - 1}`, `auto-${n - 1}`] } : {}),
  unless: [`chk-${n}`, ...SCARES],
  actions: [
    { type: "visible" as const, target: `screen-${n}`, visible: false },
    { type: "visible" as const, target: `screen-${n}-b`, visible: true },
    { type: "sound" as const, sound: "buzz" as const, at: { node: `cam-${n}` }, volume: 0.5 },
    { type: "subtitle" as const, text, duration: 6 },
  ],
});

export const config: HorrorConfig = {
  slug: "trailcam-forest-a3jn",
  title: "無人カメラ",
  intro: [
    "獣害調査で山林の作業道に入った。設置した自動撮影カメラの、SDカードを回収する。",
    "日没後の入林は禁止のはずだが、最後の一台のことが、どうしても気になった。",
  ],
  spawn: { position: [0, 1.6, 3.4], lookAt: [0, 1.5, 20] },
  fog: { color: [0.02, 0.03, 0.025], density: 0.03 },
  ambient: { intensity: 0.05, color: [0.7, 0.8, 0.9] },
  flashlight: { enabled: true, intensity: 0.7, angleDeg: 38, range: 15, color: [1, 0.97, 0.88] },
  walkSpeed: 0.09,
  droneLevel: 0.06,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.25 },
        { type: "subtitle", text: "杉林の闇に、ライトの輪だけが浮かぶ。作業道の先に、カメラが三台。", duration: 5 },
        { type: "objective", text: "三台のカメラの写真を順に確認する（E）" },
      ],
    },
    check(1, "03:11の写真。鹿が一頭。……その後ろの木の陰に、人の形をしたものが、うっすらと写っている。距離は約30メートル。"),
    auto(1, 50, "近づくと、カメラの液晶が勝手に切り替わった。木の陰の人影。距離は約30メートル。"),
    check(2, "03:12の写真。さっきより大きく、道の真ん中に立っている。距離は約12メートル。撮影の間は、一分しかないはずなのに。"),
    auto(2, 115, "液晶が点いた。人影が、道の真ん中に立っている。距離は約12メートル。"),
    {
      id: "stalker-far",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "stalker", visible: true },
        { type: "sound", sound: "step", at: { node: "stalker" }, volume: 0.6 },
        { type: "subtitle", text: "道の奥、ライトの限界のところに、写真と同じ人影が立っている。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "stalker-seen",
      when: { type: "look", target: "stalker", maxAngleDeg: 12, maxDistance: 40 },
      requires: ["stalker-far"],
      actions: [{ type: "sound", sound: "breath", at: { node: "stalker" }, volume: 0.4 }],
    },
    {
      id: "stalker-near",
      when: { type: "lookAway", target: "stalker", minAngleDeg: 60 },
      requires: ["stalker-seen"],
      unless: SCARES,
      actions: [
        { type: "move", target: "stalker", to: [0, 0, 32], duration: 0.3 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "目を離した隙に、十四メートルも近づいた。", duration: 4 },
      ],
    },
    check(3, "03:13の写真。ライトの光の中、レンズのすぐ前に、顔。距離は約3メートル。その顔は、いま、こちらを向いている。"),
    auto(3, 185, "液晶に、レンズに迫る顔。距離は約3メートル。写真の撮影時刻は、「いま」になっている。"),
    // ---- 逃げ道が塞がる ----
    {
      id: "seal",
      when: { type: "time", at: 215 },
      actions: [
        { type: "door", door: "forest-gate", state: "slam" },
        { type: "door", door: "forest-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 2], volume: 1 },
        { type: "lights", group: "trail", on: false },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "背後で林道ゲートが閉まり、作業灯が消えた。ライトの輪の外で、枝を踏む音が、近づいてくる。", duration: 6 },
        { type: "visible", target: "stalker", visible: true },
        { type: "move", target: "stalker", to: [0, 0, 24], duration: 30 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "stalker", maxAngleDeg: 20, maxDistance: 10 },
      requires: ["seal"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "stalker" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "stalker", visible: true }, { type: "jumpscare", figure: "stalker" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人カメラ",
          text: "後日、回収されたカメラのSDカードには、夜通し等間隔で撮られた数千枚の写真があった。\n最後の一枚だけ、ピントが、撮影者の顔に合っていた。",
        },
      ],
    })),
  ],
};
