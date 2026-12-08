import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「閉架書庫」の演出データ。
 * 書庫灯 group stack、端末 terminal（interact）、可動書架 slide1〜3、人影 reader。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "heisho-f4v7",
  title: "閉架書庫",
  intro: [
    "閉架書庫。依頼された一冊を、探してくる。",
    "書架の間は、狭い。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉架書庫。依頼された一冊を、探してくる。", duration: 5 },
        { type: "objective", text: "請求番号の棚を探す" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "terminal", label: "蔵書検索を使う", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "請求番号は、913.6。閲覧者の欄には、あなたの名前が、すでに入っている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "log",
      when: { type: "look", target: "log", maxAngleDeg: 35, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "入庫記録：本日一名。出庫記録：ゼロ名。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "slide1", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "背後で、電動書架が、ゴウン、と閉じる音がした。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s2",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "slide2", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "もう一列、閉じた。……誰も、ボタンに触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "stack", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "reader", visible: true },
        { type: "subtitle", text: "書庫の灯りが落ちた。奥の通路に、本を抱えた誰かが、立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "出口へ戻る" },
      ],
    },
    {
      id: "s3",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "slide3", visible: true },
        { type: "sound", sound: "rumble", at: "player", volume: 0.9 },
        { type: "face", target: "reader" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後の書架が閉じて、出口が塞がれた。奥の人影が、近づいてくる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "reader", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reader" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reader" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "閉架書庫",
          text: "翌朝、書庫の閉架図書の貸出台帳に、あなたの名前が、返却期限なしで、記入されていた。\nどの棚にも、その本は、なかった。",
        },
      ],
    })),
  ],
};
