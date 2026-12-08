import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回覧板」の演出データ。
 * 街灯 group street、表札 plate-1〜4、扉 door-1〜3、人影 neighbor / last。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kairanban-d4gd",
  title: "回覧板",
  intro: [
    "町内会の当番で、回覧板を届けて回る。",
    "三軒目まで、必ず手渡しで。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.012 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "回覧板を、三軒先まで届ける。町内会の当番だ。", duration: 5 },
        { type: "objective", text: "一軒目の呼び鈴を押す" },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "plate-1", label: "回覧板を渡す", maxDistance: 3 },
      requires: [],
      actions: [
        { type: "door", door: "door-1", state: "unlock" },
        { type: "door", door: "door-1", state: "open" },
        { type: "sound", sound: "knock", at: { node: "door-1" }, volume: 0.5 },
        { type: "subtitle", text: "「ありがとうございます」と、奥から声。……手だけが、回覧板を受け取った。", duration: 5 },
        { type: "objective", text: "二軒目へ" },
      ],
    },
    {
      id: "h1-close",
      when: { type: "after", trigger: "h1", delay: 5 },
      actions: [
        { type: "door", door: "door-1", state: "close" },
        { type: "sound", sound: "creak", at: { node: "door-1" }, volume: 0.4 },
      ],
    },
    {
      id: "neighbor",
      when: { type: "time", at: 60 },
      requires: ["h1"],
      actions: [
        { type: "visible", target: "neighbor", visible: true },
        { type: "subtitle", text: "道の脇に、近所の人が立っている。……こちらを見ている？", duration: 4 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "neighbor-gone",
      when: { type: "lookAway", target: "neighbor", minAngleDeg: 70 },
      requires: ["neighbor"],
      actions: [
        { type: "visible", target: "neighbor", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り向くと、いない。", duration: 3 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "plate-2", label: "回覧板を渡す", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "door", door: "door-2", state: "unlock" },
        { type: "door", door: "door-2", state: "open" },
        { type: "sound", sound: "knock", at: { node: "door-2" }, volume: 0.6 },
        { type: "subtitle", text: "表札は、また「田村」。「さっきも、ありがとうございました」と、同じ声。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
        { type: "objective", text: "三軒目へ" },
      ],
    },
    {
      id: "h2-close",
      when: { type: "after", trigger: "h2", delay: 5 },
      actions: [
        { type: "door", door: "door-2", state: "close" },
        { type: "lights", group: "street", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
      ],
    },
    {
      id: "street-on",
      when: { type: "after", trigger: "h2-close", delay: 3 },
      actions: [
        { type: "lights", group: "street", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "街灯が点き直した。どの家の窓にも、人影が立っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "h3",
      when: { type: "interact", target: "plate-3", label: "回覧板を渡す", maxDistance: 3 },
      requires: ["h2"],
      actions: [
        { type: "door", door: "door-3", state: "unlock" },
        { type: "door", door: "door-3", state: "open" },
        { type: "sound", sound: "knock", at: { node: "door-3" }, volume: 0.7 },
        { type: "subtitle", text: "「あとは、突き当たりだけですね」と、奥から。もう戻る道は、家の人影で塞がっている。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
        { type: "drone", level: 0.25 },
        { type: "objective", text: "突き当たりの町内会館へ" },
      ],
    },
    {
      id: "h3-close",
      when: { type: "after", trigger: "h3", delay: 4 },
      actions: [
        { type: "door", door: "door-3", state: "close" },
        { type: "sound", sound: "slam", at: { node: "door-3" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.2 },
      ],
    },
    {
      id: "last-show",
      when: { type: "zone", center: [0, 1.5, 24], radius: 5 },
      requires: ["h3"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "last", visible: true },
        { type: "lights", group: "street", on: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "会館の前に、誰かが立っている。表札の名前の人だ。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "fog", density: 0.04, duration: 3 },
      ],
    },
    {
      id: "auto-last",
      when: { type: "time", at: 230 },
      unless: ["last-show", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "last", visible: true },
        { type: "lights", group: "street", on: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "last", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["last-show", "auto-last"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "last" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "last" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回覧板",
          text: "翌日、あなたのポストには、回覧板が入っていた。\n「次の当番：あなた」の欄に、昨夜の日付と、あなたの字で書かれた署名があった。",
        },
      ],
    })),
  ],
};
