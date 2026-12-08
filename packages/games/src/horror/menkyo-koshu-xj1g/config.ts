import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「更新講習 四十八分」の演出データ。
 * モニター video-1〜3 の差し替え、人影 student（lookAway で接近）と instructor、入口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "menkyo-koshu-xj1g",
  title: "更新講習 四十八分",
  intro: [
    "免許更新の講習会場。席は自由、と書いてある。",
    "正面のモニターでビデオが流れている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.012 },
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
        { type: "subtitle", text: "免許更新の講習室。ビデオはもう始まっている。", duration: 5 },
        { type: "objective", text: "映像を見る" },
      ],
    },
    {
      id: "v2",
      when: { type: "look", target: "video-1", maxAngleDeg: 30, maxDistance: 9 },
      requires: ["intro"],
      actions: [
        { type: "visible", target: "video-1", visible: false },
        { type: "visible", target: "video-2", visible: true },
        { type: "subtitle", text: "残り時間が増えた。さっきは 48:00 だったはず。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "stu",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "student", visible: true },
        { type: "sound", sound: "creak", at: { node: "desk-3" }, volume: 0.4 },
        { type: "subtitle", text: "最後列に受講者が一人。後ろ姿が、自分の髪型に似ている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "stu2",
      when: { type: "lookAway", target: "student", minAngleDeg: 80 },
      requires: ["stu"],
      actions: [
        { type: "move", target: "student", to: [1.0, 0, 5.6], duration: 0.5 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "v3",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "video-2", visible: false },
        { type: "visible", target: "video-3", visible: true },
        { type: "sound", sound: "static", at: { node: "video-3" }, volume: 0.6 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "『残り 99:99』。映像の中の運転席に座る人が、振り返った。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 185 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "cl", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "『講習中は退室できません』", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "ins",
      when: { type: "after", trigger: "lock", delay: 5 },
      actions: [
        { type: "lights", group: "cl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "instructor", visible: true },
        { type: "move", target: "instructor", to: [0, 0, 6.0], duration: 4 },
        { type: "heartbeat", bpm: 125 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "instructor", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "instructor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "instructor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "更新講習 四十八分",
          text: "「修了証は、お帰りの際にお渡しします」\n翌朝、免許センターの講習室には出席簿だけが残っていた。\n欠席者の欄に、昨夜の日付と、あなたの名前がある。",
        },
      ],
    })),
  ],
};
