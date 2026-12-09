import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「集合写真」の演出データ。
 * 大広間の灯り group hall / alcove、三脚 tripod（調べて撮影）、座布団の人影 guest-1〜6、奥の上座の host、
 * 入口 entry、掛軸 kakejiku(-b)。shoot-1〜3 は撮影回、gate-N は次の撮影が可能になる時刻。フック：flash / guestNote。
 */
const SCARES = ["scare-hit", "scare-timeout"];
const shoot = (id: string, gate: string, req: string[], text: string, actions: Array<Record<string, unknown>>) => ({
  id,
  when: { type: "interact" as const, target: "tripod", label: "シャッターを切る", maxDistance: 2.6 },
  requires: [gate, ...req],
  unless: SCARES,
  actions: [{ type: "custom" as const, name: "flash" }, { type: "flicker" as const, duration: 0.3 }, ...(actions as never[]), { type: "subtitle" as const, text, duration: 6 }],
});

export const config: HorrorConfig = {
  slug: "ryokan-photo-rcpg",
  title: "集合写真",
  intro: [
    "社員旅行で泊まった、山あいの古い旅館。宴会はもう終わり、大広間は片づけられている。",
    "三脚に載ったカメラに、貼り紙。「集合写真、ご自由に」。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.02, 0.015], density: 0.02 },
  ambient: { intensity: 0.1, color: [1, 0.9, 0.7] },
  flashlight: { enabled: false, intensity: 0.55, angleDeg: 45, range: 12, color: [1, 0.95, 0.85] },
  walkSpeed: 0.085,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "座布団が六つ、向かい合って並んでいる。誰もいない大広間。", duration: 5 },
        { type: "objective", text: "三脚のカメラで集合写真を撮る" },
      ],
    },
    shoot("shoot-1", "intro", [], "プレビューには、座布団に座る二人が写っていた。この部屋には、今、誰もいない。", [
      { type: "visible", target: "guest-1", visible: true },
      { type: "visible", target: "guest-2", visible: true },
      { type: "heartbeat", bpm: 76 },
    ]),
    { id: "auto-1", when: { type: "time", at: 50 }, unless: ["shoot-1"], actions: [{ type: "subtitle", text: "シャッター音。誰も触っていないのに、カメラが勝手に一枚撮った。", duration: 5 }, { type: "custom", name: "flash" }, { type: "visible", target: "guest-1", visible: true }, { type: "visible", target: "guest-2", visible: true }] },
    {
      id: "guest-away",
      when: { type: "lookAway", target: "guest-1", minAngleDeg: 70 },
      requiresAny: ["shoot-1", "auto-1"],
      actions: [{ type: "visible", target: "guest-3", visible: true }, { type: "sound", sound: "whisper", at: "behind", volume: 0.5 }],
    },
    { id: "gate-2", when: { type: "time", at: 100 }, actions: [{ type: "subtitle", text: "ふたたび、三脚のランプが赤く点滅した。もう一枚、撮れという合図らしい。", duration: 5 }, { type: "sound", sound: "chime", at: { node: "tripod" }, volume: 0.5 }] },
    shoot("shoot-2", "gate-2", [], "写真の人数が増えている。四人。五人目の顔は、レンズの方を向いていた。", [
      { type: "visible", target: "guest-4", visible: true },
      { type: "visible", target: "guest-5", visible: true },
      { type: "lights", group: "hall", on: false },
      { type: "drone", level: 0.15 },
      { type: "heartbeat", bpm: 88 },
    ]),
    { id: "light-back", when: { type: "after", trigger: "shoot-2", delay: 2.5 }, actions: [{ type: "lights", group: "hall", on: true }, { type: "flicker", duration: 1 }] },
    { id: "auto-2", when: { type: "time", at: 150 }, requires: ["gate-2"], unless: ["shoot-2"], actions: [{ type: "custom", name: "flash" }, { type: "visible", target: "guest-4", visible: true }, { type: "visible", target: "guest-5", visible: true }, { type: "subtitle", text: "勝手にシャッターが切れた。座布団の人影が、四人に増えている。", duration: 5 }] },
    { id: "gate-3", when: { type: "time", at: 170 }, actions: [{ type: "sound", sound: "chime", at: { node: "tripod" }, volume: 0.5 }] },
    shoot("shoot-3", "gate-3", [], "六人。全員が、こちらを向いている。……写真の端に、もう一人。", [
      { type: "visible", target: "guest-6", visible: true },
      { type: "custom", name: "guestNote" },
      { type: "face", target: "guest-1" },
      { type: "face", target: "guest-2" },
      { type: "face", target: "guest-3" },
      { type: "face", target: "guest-4" },
      { type: "face", target: "guest-5" },
      { type: "face", target: "guest-6" },
      { type: "drone", level: 0.3 },
      { type: "heartbeat", bpm: 108 },
    ]),
    { id: "auto-3", when: { type: "time", at: 215 }, requires: ["gate-3"], unless: ["shoot-3"], actions: [{ type: "custom", name: "flash" }, { type: "custom", name: "guestNote" }, { type: "visible", target: "guest-6", visible: true }, { type: "face", target: "guest-1" }, { type: "face", target: "guest-2" }, { type: "face", target: "guest-3" }, { type: "face", target: "guest-4" }, { type: "face", target: "guest-5" }, { type: "face", target: "guest-6" }, { type: "subtitle", text: "三度目のシャッター。座っていた全員が、一斉にこちらを向いた。", duration: 5 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 235 },
      requiresAny: ["shoot-3", "auto-3"],
      actions: [
        { type: "door", door: "entry", state: "slam" },
        { type: "door", door: "entry", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "lights", group: "hall", on: false },
        { type: "lights", group: "alcove", on: true },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "heartbeat", bpm: 115 },
        { type: "subtitle", text: "入口が閉まり、灯りが落ちた。掛軸が「満席」に変わっている。床の間の前、七人目が座っている。", duration: 7 },
      ],
    },
    { id: "host-show", when: { type: "after", trigger: "lock", delay: 5 }, actions: [{ type: "visible", target: "host", visible: true }, { type: "sound", sound: "breath", at: { node: "host" }, volume: 0.8 }, { type: "heartbeat", bpm: 130 }] },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "host", maxAngleDeg: 20, maxDistance: 14 },
      requires: ["host-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "host" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "visible", target: "host", visible: true }, { type: "jumpscare", figure: "host" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "集合写真",
          text: "後日、同僚に配られた集合写真は、六人のはずが七人で写っていた。\n七人目だけが、写真の中でレンズを見ていなかった。それは、撮影者のすぐ後ろを見ていた。",
        },
      ],
    })),
  ],
};
