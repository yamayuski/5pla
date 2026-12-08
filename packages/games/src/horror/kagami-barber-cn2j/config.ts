import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鏡の三番席」の演出データ。
 * 照明 group shop、鏡の人影 refl、背後の客 guest、入口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kagami-barber-cn2j",
  title: "鏡の三番席",
  intro: [
    "閉店後の理髪店。入口の鍵だけが開いていた。",
    "三番席の鏡が、少しだけ曇っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.014 },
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
        { type: "subtitle", text: "鍵の開いていた理髪店。「三番席へどうぞ」と掲示だけが光っている。", duration: 5 },
        { type: "objective", text: "三番席の鏡を確かめる" },
      ],
    },
    {
      id: "mirror",
      when: { type: "look", target: "mirror-2", maxAngleDeg: 25, maxDistance: 6 },
      requires: ["intro"],
      actions: [
        { type: "subtitle", text: "真ん中の鏡だけ、少しだけ遅れて動く気がする。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "refl1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "refl", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の中の誰かが、あなたの背後に立っている。振り返っても、いない。", duration: 4 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "refl-away",
      when: { type: "lookAway", target: "refl", minAngleDeg: 70 },
      requires: ["refl1"],
      actions: [
        { type: "visible", target: "refl", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "pole",
      when: { type: "time", at: 105 },
      actions: [
        { type: "sound", sound: "creak", at: { node: "pole" }, volume: 0.6 },
        { type: "subtitle", text: "サインポールの回る音が、止まったり、逆に回ったりしている。", duration: 5 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "chair",
      when: { type: "time", at: 140 },
      actions: [
        { type: "move", target: "chair-2", to: [0, 0.45, 7.0], duration: 2 },
        { type: "sound", sound: "creak", at: { node: "chair-2" }, volume: 0.6 },
        { type: "subtitle", text: "三番席の椅子が、ひとりでに入口のほうへ向き直った。", duration: 5 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 175 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "shop", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "「お客様、三番席へどうぞ」", duration: 5 },
        { type: "objective", text: "三番席の鏡を見る" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "shop", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guest", visible: true },
        { type: "subtitle", text: "鏡には、座った客の頭を押さえて待つ理髪師の影が三人分。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guest", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鏡の三番席",
          text: "「刈りますね」\n翌朝、店の三番席には、まだ温かい刈り取られた髪の山だけが残っていた。\n誰の髪かは、誰にも分からなかった。",
        },
      ],
    })),
  ],
};
