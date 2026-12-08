import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「呼出ベルの十三番」の演出データ。
 * 呼出ベル pager の鳴動（bell）と interact、人影 diner-1〜3 / server、自動ドア exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sa-pager-b13w",
  title: "呼出ベルの十三番",
  intro: [
    "深夜のサービスエリア。フードコートの席はまばら。",
    "呼出ベルが鳴るのを待つ。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.07, 0.07, 0.07], density: 0.01 },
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
        { type: "subtitle", text: "深夜のサービスエリア。注文を済ませ、呼出ベルを受け取った。十三番。", duration: 5 },
        { type: "objective", text: "ベルが鳴るのを待つ" },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "bell", at: { node: "pager" }, volume: 0.8 },
        { type: "subtitle", text: "ベルが鳴った。電光掲示は「十一番」。まだ自分の番号ではない。", duration: 5 },
        { type: "visible", target: "diner-1", visible: true },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "diner-1", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "diner-1", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "席が空いた。足音は、あなたの後ろを通っていった。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "time", at: 95 },
      actions: [
        { type: "sound", sound: "bell", at: { node: "pager" }, volume: 0.9 },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "ベルが勝手に鳴る。掲示は「十二番」。", duration: 5 },
        { type: "visible", target: "diner-2", visible: true },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "d2-gone",
      when: { type: "lookAway", target: "diner-2", minAngleDeg: 70 },
      requires: ["p2"],
      actions: [
        { type: "visible", target: "diner-2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "touch",
      when: { type: "interact", target: "pager", label: "ベルを手に取る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "pager" }, volume: 0.6 },
        { type: "subtitle", text: "ベルの裏に、番号シールが二枚。十三番の下に、あなたの知らない名前。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "p3",
      when: { type: "time", at: 140 },
      actions: [
        { type: "sound", sound: "bell", at: { node: "pager" }, volume: 1.0 },
        { type: "visible", target: "diner-3", visible: true },
        { type: "subtitle", text: "三度目のベル。人影が、席から立ち上がった。", duration: 4 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "court", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "「十三番のお客様、お待たせしました」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "court", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "server", visible: true },
        { type: "move", target: "server", to: [0, 0, 9], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "server", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "server" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "server" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "呼出ベルの十三番",
          text: "「お料理、できあがりました」\n翌朝、フードコートのテーブルに、手つかずの定食が冷めたまま置かれていた。\n呼出ベルは、十四番になっていた。",
        },
      ],
    })),
  ],
};
