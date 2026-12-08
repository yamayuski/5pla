import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ラックの稼働率」の演出データ。
 * 照明 group hall、ランプ led-1〜4 / led-x、人影 admin / reflection、扉 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "saba-ru-mu-ug1h",
  title: "ラックの稼働率",
  intro: [
    "データセンターのサーバー室。夜間の巡回を任された。",
    "冷たい空気と、ファンの音。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "データセンターのサーバー室。冷気と、ファンの低い唸り。", duration: 5 },
        { type: "objective", text: "ラックのランプを確認しながら奥へ進む" },
      ],
    },
    {
      id: "log",
      when: { type: "interact", target: "console", label: "巡回ログを見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "異常０件。……このあとの時間帯の記録が、すでに、書き込まれている。", duration: 4 },
      ],
    },
    {
      id: "led1",
      when: { type: "interact", target: "led-1", label: "ランプを確認する", maxDistance: 3 },
      requires: ["log"],
      actions: [
        { type: "subtitle", text: "緑。正常。ファンの音が、不規則に、重なる。", duration: 5 },
      ],
    },
    {
      id: "led-x",
      when: { type: "time", at: 55 },
      actions: [
        { type: "sound", sound: "breath", at: { node: "led-x" }, volume: 0.5 },
        { type: "subtitle", text: "赤いランプ。……呼吸のように、明滅している。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "admin",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "admin", visible: true },
        { type: "subtitle", text: "通路の奥に、作業員が立っている。背を向けて、ラックを見つめている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "admin-gone",
      when: { type: "lookAway", target: "admin", minAngleDeg: 65 },
      requires: ["admin"],
      actions: [
        { type: "visible", target: "admin", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "led3",
      when: { type: "interact", target: "led-3", label: "ランプを確認する", maxDistance: 3 },
      requires: ["led1"],
      actions: [
        { type: "subtitle", text: "緑。正常。……ガラスの扉に、あなたの背後が映っている。誰か、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "停電。ラックのランプだけが、闇の中、いっせいに、赤く、呼吸する。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "visible", target: "reflection", visible: true },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "非常口が、閉まった。ラックの扉のガラスに、自分でない顔が映っている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "赤いラックを確認する" },
      ],
    },
    {
      id: "check",
      when: { type: "interact", target: "led-x", label: "赤いラックを確認する", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "breath", at: { node: "led-x" }, volume: 1.0 },
        { type: "move", target: "reflection", to: [2.0, 0, 15], duration: 0.8 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉のガラスの中で、顔が、すっと、こちら側へ抜けてきた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["check", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "reflection", to: [2.0, 0, 15], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "reflection", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["check", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reflection" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "reflection" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ラックの稼働率",
          text: "翌朝、保守管理者は言った。「あのラックは、三年前に、撤去しています」\n巡回ログには、あなたの入室記録のあとに、退室記録が、二人分、書かれていた。",
        },
      ],
    })),
  ],
};
