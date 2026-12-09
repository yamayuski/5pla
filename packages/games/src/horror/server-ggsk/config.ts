import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「冷却不能」の演出データ。
 * 室内灯 group dc、警報灯 group alarm、温度表示 t0〜t3（切り替え）、制御盤 ctrl（interact）、人影 op / op2。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "server-ggsk",
  title: "冷却不能",
  intro: [
    "夜間の巡回当番。データセンターのサーバー室を一周する。",
    "ファンの音が、いつもより小さい。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.8, 0.9, 1.0] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間の巡回。ラックのファンの音が、いつもより、小さい。", duration: 5 },
        { type: "objective", text: "冷却装置の制御盤を再起動する（奥の壁）" },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 45 },
      actions: [
        { type: "visible", target: "t0", visible: false },
        { type: "visible", target: "t1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "室温 31℃。冷却が止まっている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "op2-on",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "op2", visible: true },
        { type: "subtitle", text: "通路の奥、ラックの陰に、白衣が立っている。……この時間、人はいないはず。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "op2-off",
      when: { type: "lookAway", target: "op2", minAngleDeg: 60 },
      requires: ["op2-on"],
      actions: [
        { type: "visible", target: "op2", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "t2",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "t1", visible: false },
        { type: "visible", target: "t2", visible: true },
        { type: "lights", group: "alarm", on: true },
        { type: "sound", sound: "buzz", at: "player", volume: 0.7 },
        { type: "subtitle", text: "室温 47℃。警報。サーバーの LED が、順番に消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.6 },
      ],
    },
    {
      id: "reboot",
      when: { type: "interact", target: "ctrl", label: "冷却を再起動する", maxDistance: 3 },
      requires: ["t2"],
      unless: ["blackout"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.5 },
        { type: "lights", group: "dc", on: false },
        { type: "subtitle", text: "再起動。……室内灯が、全部落ちた。ファンの音だけが、ひとつ増えている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
      ],
    },
    {
      id: "blackout",
      when: { type: "time", at: 160 },
      unless: ["reboot"],
      actions: [
        { type: "lights", group: "dc", on: false },
        { type: "visible", target: "t2", visible: false },
        { type: "visible", target: "t3", visible: true },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 110 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "温度表示が壊れた。電源が落ち、非常灯だけが残る。", duration: 5 },
        { type: "objective", text: "非常口へ" },
      ],
    },
    {
      id: "open",
      when: { type: "after", trigger: "blackout", delay: 4 },
      requiresAny: ["blackout"],
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "visible", target: "op", visible: true },
        { type: "heartbeat", bpm: 128 },
        { type: "subtitle", text: "非常口の前に、白衣の人が立っている。……ラックの稼働音と同じ、一定のリズムで揺れている。", duration: 5 },
        { type: "face", target: "op" },
      ],
    },
    {
      id: "open2",
      when: { type: "after", trigger: "reboot", delay: 6 },
      requiresAny: ["reboot"],
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "visible", target: "op", visible: true },
        { type: "heartbeat", bpm: 128 },
        { type: "subtitle", text: "非常口の前に、白衣の人が立っている。……ラックの稼働音と同じ、一定のリズムで揺れている。", duration: 5 },
        { type: "face", target: "op" },
        { type: "visible", target: "t3", visible: true },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "op", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["open", "open2"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "op" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "op" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "冷却不能",
          text: "翌朝、サーバー室のログには、無人の夜間に三百四十七回の入室記録が残っていた。\n最後のログは、「ようこそ」だった。",
        },
      ],
    })),
  ],
};
