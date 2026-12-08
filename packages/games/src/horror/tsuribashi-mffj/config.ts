import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「吊り橋の板」の演出データ。
 * 照明 group a/b/c、板の番号 plank-1〜5、人影 w1 / w2 / under。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribashi-mffj",
  title: "吊り橋の板",
  intro: [
    "谷にかかる古い吊り橋を、夜に、渡る。",
    "板の数を、数えながら、歩く。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 15] },
  fog: { color: [0.02, 0.03, 0.04], density: 0.018 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.3 },
        { type: "subtitle", text: "谷にかかる古い吊り橋。板の隙間から、下の暗闇が、見える。", duration: 5 },
        { type: "objective", text: "向こう岸まで渡る" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "plank-1", label: "板の番号を確認する", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "八枚目。……ここまで、八枚。数え間違えは、していない。", duration: 5 },
      ],
    },
    {
      id: "sway",
      when: { type: "zone", center: [0, 1.5, 10], radius: 3 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.5 },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "subtitle", text: "橋が、揺れた。風はない。自分と同じ歩調で、下から、揺らされている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "橋の先に、人が立っている。向こう岸から、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "move", target: "w2", to: [0, 0, 8], duration: 0.1 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "plank-3", label: "板の番号を確認する", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "二十四枚目。……さっきも、二十四で、止まった気がする。", duration: 4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "under",
      when: { type: "zone", center: [0, 1.5, 20], radius: 3 },
      actions: [
        { type: "visible", target: "under", visible: true },
        { type: "sound", sound: "footsteps", at: "player", volume: 0.6 },
        { type: "subtitle", text: "橋の真ん中。足元の隙間から、真下に、同じ歩幅で歩く、人影。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "b", on: false },
        { type: "sound", sound: "creak", at: "player", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "真ん中の灯りが消えた。板が、一枚、ずるりと、外れる音。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "b", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "w1", visible: true },
        { type: "visible", target: "w2", visible: true },
        { type: "subtitle", text: "前にも、後ろにも、人影。橋の両端を、塞いでいる。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "渡りきる、または、戻る" },
      ],
    },
    {
      id: "mid",
      when: { type: "interact", target: "sign-mid", label: "橋の真ん中で、足を止める", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "w1", to: [0, 0, 24], duration: 1.0 },
        { type: "move", target: "w2", to: [0, 0, 16], duration: 1.0 },
        { type: "sound", sound: "rumble", at: "behind", volume: 1.0 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "橋が、前後から、揺らされる。目の前に、顔が、二つ。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["mid", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "w1", to: [0, 0, 24], duration: 1.5 },
        { type: "move", target: "w2", to: [0, 0, 16], duration: 1.5 },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "w1", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["mid", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "w1" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "w1" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "吊り橋の板",
          text: "翌朝、吊り橋は老朽化のため、通行止めになっていた。\n板は、数えたときより、一枚多かった。多い板だけが、濡れていた。",
        },
      ],
    })),
  ],
};
