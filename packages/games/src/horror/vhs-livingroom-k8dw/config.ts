import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「巻き戻し」の演出データ。
 * テレビ画面 tv-a（砂嵐）/ tv-b / tv-c / tv-d、ビデオデッキ vcr（調べる）、プレイヤーの背後のソファに座る sofaman、
 * 玄関戸 front-door、灯り group room。テレビの映像と現実のソファが一致していく。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "vhs-livingroom-k8dw",
  title: "巻き戻し",
  intro: [
    "亡くなった祖父の家を片づけに来た。居間には、ビデオデッキに差さったままの一本のテープ。",
    "「ひとりで見ないこと」と貼り紙がある。……でも、ほかに誰もいない。",
  ],
  spawn: { position: [0, 1.6, 2.8], lookAt: [0, 1.0, 4.6] },
  fog: { color: [0.03, 0.025, 0.02], density: 0.015 },
  ambient: { intensity: 0.1, color: [1, 0.92, 0.8] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 9, color: [1, 0.95, 0.85] },
  walkSpeed: 0.08,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: { node: "tv-a" }, volume: 0.3 },
        { type: "subtitle", text: "砂嵐のテレビ。デッキのランプが、赤く点滅している。", duration: 5 },
        { type: "objective", text: "ビデオデッキのテープを再生する（E）" },
      ],
    },
    {
      id: "play",
      when: { type: "interact", target: "vcr", label: "再生する", maxDistance: 2.4 },
      unless: ["play-auto"],
      actions: [
        { type: "visible", target: "tv-a", visible: false },
        { type: "visible", target: "tv-b", visible: true },
        { type: "sound", sound: "rattle", at: { node: "vcr" }, volume: 0.6 },
        { type: "subtitle", text: "「23:12」。映っているのは、この居間。誰もいない、同じ部屋。", duration: 5 },
        { type: "objective", text: "映像を見る" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "play-auto",
      when: { type: "time", at: 30 },
      unless: ["play"],
      actions: [
        { type: "visible", target: "tv-a", visible: false },
        { type: "visible", target: "tv-b", visible: true },
        { type: "sound", sound: "rattle", at: { node: "vcr" }, volume: 0.6 },
        { type: "subtitle", text: "デッキが勝手に再生を始めた。映っているのは、この居間。", duration: 5 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "tv-seat",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "tv-b", visible: false },
        { type: "visible", target: "tv-c", visible: true },
        { type: "sound", sound: "static", at: { node: "tv-c" }, volume: 0.5 },
        { type: "subtitle", text: "画面の端、ソファに誰かが座っている。背を向けた、白髪の頭。……プレイヤーの、真後ろの席だ。", duration: 7 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "man-show",
      when: { type: "after", trigger: "tv-seat", delay: 6 },
      actions: [
        { type: "visible", target: "sofaman", visible: true },
        { type: "sound", sound: "thud", at: { node: "sofaman" }, volume: 0.5 },
        { type: "sound", sound: "creak", at: { node: "sofaman" }, volume: 0.6 },
      ],
    },
    {
      id: "man-seen",
      when: { type: "look", target: "sofaman", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["man-show"],
      unless: SCARES,
      actions: [
        { type: "subtitle", text: "本当に座っている。祖父の背中とそっくりだ。身じろぎもしない。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "man-away",
      when: { type: "lookAway", target: "sofaman", minAngleDeg: 70 },
      requires: ["man-seen"],
      unless: SCARES,
      actions: [{ type: "sound", sound: "breath", at: "behind", volume: 0.6 }],
    },
    {
      id: "rewind",
      when: { type: "interact", target: "vcr", label: "巻き戻す", maxDistance: 2.4 },
      requires: ["tv-seat"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "tv-c", visible: false },
        { type: "visible", target: "tv-d", visible: true },
        { type: "sound", sound: "rattle", at: { node: "vcr" }, volume: 0.9 },
        { type: "subtitle", text: "巻き戻し。画面の中のソファの人が、ゆっくり、こちらを向いた。", duration: 5 },
        { type: "face", target: "sofaman" },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "rewind-auto",
      when: { type: "time", at: 150 },
      unless: ["rewind", ...SCARES],
      actions: [
        { type: "visible", target: "tv-c", visible: false },
        { type: "visible", target: "tv-d", visible: true },
        { type: "sound", sound: "rattle", at: { node: "vcr" }, volume: 0.9 },
        { type: "subtitle", text: "デッキが勝手に巻き戻した。画面の中の人が、こちらを向く。", duration: 5 },
        { type: "face", target: "sofaman" },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "front-door", state: "slam" },
        { type: "door", door: "front-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "front-door" }, volume: 0.9 },
        { type: "lights", group: "room", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "玄関の戸が閉まり、灯りが落ちた。テレビの光だけが、居間を青く照らす。", duration: 6 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "turn",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "visible", target: "sofaman", visible: true },
        { type: "face", target: "sofaman" },
        { type: "move", target: "sofaman", to: [0, 0, 1.9], duration: 8 },
        { type: "sound", sound: "creak", at: { node: "sofaman" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "ソファがきしむ。後ろの人が、立ち上がってこちらへ歩いてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "sofaman", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["turn"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "sofaman" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "sofaman", visible: true }, { type: "jumpscare", figure: "sofaman" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "巻き戻し",
          text: "遺品整理の業者が見つけたテープには、無人の居間を二時間撮り続けた映像があった。\n最後の三分だけ、ソファの前に立つ、この家の新しい持ち主の後ろ姿が映っていた。",
        },
      ],
    })),
  ],
};
