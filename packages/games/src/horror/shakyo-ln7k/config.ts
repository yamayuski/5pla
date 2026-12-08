import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写経堂」の演出データ。
 * 照明 group hall/buddha、行の看板 line-1〜4、写経 scroll、人影 monk / kneeler、扉 shoji。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shakyo-ln7k",
  title: "写経堂",
  intro: [
    "寺の写経堂で、一晩かけて写経をする。",
    "手本は、二百六十二字。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.3 },
        { type: "subtitle", text: "寺の写経堂。夜通し、筆を動かす。", duration: 5 },
        { type: "objective", text: "手本を見ながら、写経を続ける" },
      ],
    },
    {
      id: "model",
      when: { type: "interact", target: "model", label: "手本を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "二百六十二字。……あなたの写経は、すでに二百六十字を超えている。", duration: 5 },
      ],
    },
    {
      id: "scroll",
      when: { type: "interact", target: "scroll", label: "自分の写経を確かめる", maxDistance: 3 },
      requires: ["model"],
      actions: [
        { type: "subtitle", text: "四行目が、まだ墨の乾いていない字で、書き足されている。……あなたの筆跡だ。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "brush",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "サラ、サラ……筆の走る音。自分の手は、止まっているのに。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "monk",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "monk", visible: true },
        { type: "lights", group: "buddha", on: true },
        { type: "subtitle", text: "仏像の脇に、僧が、静かに座っている。夜の勤行の時間ではないはず。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "monk-gone",
      when: { type: "lookAway", target: "monk", minAngleDeg: 65 },
      requires: ["monk"],
      actions: [
        { type: "visible", target: "monk", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "line",
      when: { type: "interact", target: "line-4", label: "四行目を見る", maxDistance: 3 },
      requires: ["scroll"],
      actions: [
        { type: "subtitle", text: "『無眼耳鼻舌身意』。……読み終えた瞬間、隣の席で、筆を置く音がした。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "sound", sound: "bell", at: "player", volume: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "shake", intensity: 0.02, duration: 1.5 },
        { type: "subtitle", text: "鐘が鳴った。堂内の灯りが、すべて消えた。経を読む低い声だけが、重なって聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "shoji", state: "close" },
        { type: "sound", sound: "slam", at: { node: "shoji" }, volume: 0.8 },
        { type: "visible", target: "kneeler", visible: true },
        { type: "subtitle", text: "障子が閉まった。背後に、正座している人影。……筆を持つ手だけが、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "写経を書き終える" },
      ],
    },
    {
      id: "last",
      when: { type: "interact", target: "scroll", label: "最後の一字を書く", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "kneeler", to: [0, 0, 2.2], duration: 0.8 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後の一字を置いた瞬間、背後の筆の音が、止まった。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 36 },
      unless: ["last", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "kneeler", to: [0, 0, 2.2], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kneeler", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["last", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kneeler" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kneeler" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写経堂",
          text: "朝、住職が写経を確かめると、二百六十三字目に、見知らぬ一字が、書き足されていた。\n墨は、まだ、湿っていた。",
        },
      ],
    })),
  ],
};
