import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夕焼けチャイム」の演出データ。
 * チャイムの音程変化（字幕）、人影 kid / woman、門 road-gate、霧。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bosai-musen-uv0v",
  title: "夕焼けチャイム",
  intro: [
    "過疎の集落に迷い込んだ。夕焼けの色の広場。",
    "どこからか、チャイムが聞こえる。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 12] },
  fog: { color: [0.18, 0.1, 0.08], density: 0.012 },
  ambient: { intensity: 0.3, color: [1, 0.7, 0.5] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夕方の村。スピーカーから、五時のチャイムが流れ始めた。", duration: 5 },
        { type: "objective", text: "操作箱を調べる" },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "いつもより、半音低い。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "box",
      when: { type: "interact", target: "box", label: "操作箱を調べる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "box" }, volume: 0.6 },
        { type: "subtitle", text: "電源が入っていない。配線は、切れたまま。", duration: 5 },
        { type: "objective", text: "チャイムの出所を探す" },
      ],
    },
    {
      id: "c2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.8 },
        { type: "visible", target: "kid", visible: true },
        { type: "subtitle", text: "もっと低い。広場の隅で、子どもが歌っている。", duration: 4 },
        { type: "heartbeat", bpm: 85 },
      ],
    },
    {
      id: "kid-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 70 },
      requires: ["c2"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.9 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "チャイムは、人の声そのものになった。低い、女の声。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "fog", density: 0.04, duration: 6 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 180 },
      actions: [
        { type: "door", door: "road-gate", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "road-gate" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "yard", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "スピーカーが、あなたの名前を呼んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yard", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "woman", visible: true },
        { type: "move", target: "woman", to: [0, 0, 10], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "woman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "woman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "woman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夕焼けチャイム",
          text: "「かえりましょう」\n翌日、廃村の防災無線の記録に、午後五時の放送が一件だけ残っていた。\n放送者は、あなたの声だった。",
        },
      ],
    })),
  ],
};
