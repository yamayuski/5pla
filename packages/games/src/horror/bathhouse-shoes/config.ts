import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「下駄箱の番号」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 big-geta、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["check-geta", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bathhouse-shoes",
  title: "下駄箱の番号",
  intro: ["閉店後の銭湯で、脱衣所の籠を片付けている。", "木の下駄箱と、竹の籠が並ぶ脱衣所。"],
  spawn: { position: [0, 1.6, 2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.85, 0.88, 0.95] },
  flashlight: { enabled: false, intensity: 0.7, angleDeg: 42, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "湯気の残る匂い。木札の触れ合う音。", duration: 5 },
        { type: "objective", text: "籠を棚へ戻して回る" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥で、下駄箱の扉がかたりと開いた。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。下駄箱の木札が、全部裏返っていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "下駄箱の列の奥に、濡れ髪の人影が立っていた。", duration: 4 },
      ],
    },
    {
      id: "glimpse-gone",
      when: { type: "after", trigger: "glimpse", delay: 1.2 },
      actions: [{ type: "visible", target: "behind", visible: false }],
    },
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "entry-door", state: "slam" },
        { type: "door", door: "entry-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "subtitle", text: "脱衣所の戸が閉まり、扉の開く音が続いた。", duration: 5 },
      ],
    },
    {
      id: "blackout",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "flicker", duration: 1.5 },
        { type: "lights", group: "front", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 104 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "objective", text: "奥の大きな下駄箱を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。奥の下駄箱から、濡れた足音が近づいてくる。", duration: 7 },
      ],
    },
    {
      id: "check-geta",
      when: { type: "interact", target: "big-geta", label: "奥の下駄箱を確かめる", maxDistance: 2.6 },
      requires: ["blackout"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "下駄箱の番号",
          text: "翌朝、番台は下駄箱に、濡れた下駄を見つけた。\\n木札の番号は、あなたの鍵と同じだった。",
        },
      ],
    })),
  ],
};
