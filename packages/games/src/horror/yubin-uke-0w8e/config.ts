import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「集合ポストの四〇二」の演出データ。
 * ポスト box-3 の look→interact、ランプ表示 lightsw、階段扉 stair-door、人影 tenant。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yubin-uke-0w8e",
  title: "集合ポストの四〇二",
  intro: [
    "団地のエントランス。蛍光灯が一本、ちらついている。",
    "集合ポストを確認して、階段で上がろう。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 7] },
  fog: { color: [0.05, 0.06, 0.05], density: 0.013 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "深夜帰宅。ポストを確認してから上がろう。", duration: 5 },
        { type: "objective", text: "自分の部屋のポストを見る" },
      ],
    },
    {
      id: "look",
      when: { type: "look", target: "box-3", maxAngleDeg: 30, maxDistance: 6 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "402だけ、封筒が溢れている。自分の部屋は302のはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "pick",
      when: { type: "interact", target: "box-3", label: "402のポストを開ける", maxDistance: 3 },
      requires: ["look"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-3" }, volume: 0.6 },
        { type: "subtitle", text: "全部、宛名は自分の名前。差出人は『402号室』。", duration: 5 },
        { type: "objective", text: "階段へ向かう" },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "light",
      when: { type: "after", trigger: "pick", delay: 8 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "集合ポストの『402号室 在宅』のランプが点いた。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "foot",
      when: { type: "time", at: 150 },
      requires: ["pick"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "stair-door" }, volume: 0.7 },
        { type: "subtitle", text: "階段を、一段ずつ降りてくる足音。", duration: 5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 185 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "lob", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "自動ドアが閉まった。『お帰りなさい』と、郵便受けの口から声がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "open",
      when: { type: "after", trigger: "lock", delay: 5 },
      actions: [
        { type: "lights", group: "lob", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "stair-door", state: "unlock" },
        { type: "door", door: "stair-door", state: "open" },
        { type: "visible", target: "tenant", visible: true },
        { type: "move", target: "tenant", to: [1.0, 0, 4.4], duration: 4 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tenant", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenant" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenant" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "集合ポストの四〇二",
          text: "「ただいま、って言ってよ」\n翌朝、402号室のポストは空になっていた。\n302号室の表札だけが、空欄に変わっていた。",
        },
      ],
    })),
  ],
};
