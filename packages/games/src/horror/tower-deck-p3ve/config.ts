import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「展望フロア」の演出データ。
 * コイン式の望遠鏡 scope-1〜3（調べる）、エレベーターの扉 lift-door、灯り group deck、
 * 通路の北端に立つ far、窓の外の空中の window-fig、最後に南側に現れる behind。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const peek = (n: number, text: string, acts: Array<Record<string, unknown>>) => ({
  id: `peek-${n}`,
  when: { type: "interact" as const, target: `scope-${n}`, label: "望遠鏡をのぞく", maxDistance: 2.2 },
  ...(n > 1 ? { requiresAny: [`peek-${n - 1}`, `auto-${n - 1}`] } : {}),
  unless: [`auto-${n}`, ...SCARES],
  actions: [{ type: "sound" as const, sound: "chime" as const, at: { node: `scope-${n}` }, volume: 0.5 }, ...(acts as never[]), { type: "subtitle" as const, text, duration: 7 }],
});
const auto = (n: number, at: number, text: string) => ({
  id: `auto-${n}`,
  when: { type: "time" as const, at },
  ...(n > 1 ? { requiresAny: [`peek-${n - 1}`, `auto-${n - 1}`] } : {}),
  unless: [`peek-${n}`, ...SCARES],
  actions: [{ type: "sound" as const, sound: "buzz" as const, at: { node: `scope-${n}` }, volume: 0.5 }, { type: "subtitle" as const, text, duration: 6 }],
});

export const config: HorrorConfig = {
  slug: "tower-deck-p3ve",
  title: "展望フロア",
  intro: [
    "閉館間際の電波塔の展望フロア。エレベーターを待つあいだに、夜景を見て回る。",
    "望遠鏡の脇の貼り紙。「窓の中を、のぞかないでください」。……窓の、中？",
  ],
  spawn: { position: [0.2, 1.6, 2.4], lookAt: [1.5, 1.4, 10] },
  fog: { color: [0.02, 0.025, 0.04], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.85, 0.9, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 14, color: [1, 0.97, 0.9] },
  walkSpeed: 0.085,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.25 },
        { type: "subtitle", text: "二百五十メートル下に、街の灯りが、粒のように広がっている。", duration: 5 },
        { type: "objective", text: "望遠鏡を順にのぞいて、夜景を見る（E）" },
      ],
    },
    peek(1, "遠くの街の夜景。その中に、小さくこの塔が見えた。展望フロアの窓に、人が一人、立っている。……あの窓は、いま立っている窓だ。", [{ type: "heartbeat", bpm: 74 }]),
    auto(1, 55, "望遠鏡が勝手に動き、街の奥の小さな塔を捉えた。窓に、人が一人、立っている。"),
    {
      id: "far-show",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "far", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "通路の北の端に、人が立っている。望遠鏡の中の人影と、同じ立ち姿だ。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "far-seen",
      when: { type: "look", target: "far", maxAngleDeg: 12, maxDistance: 30 },
      requires: ["far-show"],
      actions: [{ type: "sound", sound: "whisper", at: { node: "far" }, volume: 0.4 }],
    },
    {
      id: "far-near",
      when: { type: "lookAway", target: "far", minAngleDeg: 60 },
      requires: ["far-seen"],
      unless: SCARES,
      actions: [
        { type: "move", target: "far", to: [0, 0, 20], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離した間に、通路の人影が、八メートルほど近づいた。", duration: 4 },
      ],
    },
    peek(2, "二台目の望遠鏡。今度の窓に立つ人は、こちらに手を振っている。……すぐ、真横の窓の外で、同じ動きを、している気がする。", [{ type: "heartbeat", bpm: 88 }]),
    auto(2, 125, "望遠鏡が勝手にズームした。窓の中の人が、手を振っている。"),
    {
      id: "window-show",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "window-fig", visible: true },
        { type: "sound", sound: "knock", at: { node: "window-fig" }, volume: 0.9 },
        { type: "lights", group: "deck", on: false },
        { type: "subtitle", text: "停電。窓の外、地上二百五十メートルの空中で、白い服の人が、ガラスを叩いている。", duration: 6 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    { id: "deck-back", when: { type: "after", trigger: "window-show", delay: 3 }, actions: [{ type: "lights", group: "deck", on: true }, { type: "flicker", duration: 1 }, { type: "visible", target: "window-fig", visible: false }] },
    peek(3, "三台目。窓の中の人が、望遠鏡のレンズを、まっすぐのぞき返している。その背後の廊下に、いま、自分が立っている。", [{ type: "heartbeat", bpm: 100 }]),
    auto(3, 180, "三台目が自動で作動した。レンズの向こうの目と、目が合った。"),
    // ---- 逃げ道が塞がる ----
    {
      id: "lift-shut",
      when: { type: "time", at: 210 },
      actions: [
        { type: "door", door: "lift-door", state: "slam" },
        { type: "door", door: "lift-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 1], volume: 1 },
        { type: "sound", sound: "chime", at: [0, 2, 1], volume: 0.9 },
        { type: "lights", group: "deck", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "shake", intensity: 0.03, duration: 1.2 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "エレベーターの扉が閉まって、降下していく音。展望フロアの灯りがすべて消えた。塔が、風で軋んでいる。", duration: 7 },
      ],
    },
    {
      id: "behind-show",
      when: { type: "after", trigger: "lift-shut", delay: 9 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "move", target: "behind", to: [0, 0, 8], duration: 20 },
        { type: "sound", sound: "breath", at: { node: "behind" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "南の暗がりから、望遠鏡の中で見た人が、一歩ずつ近づいてくる。窓ガラスに、その姿は映っていない。", duration: 7 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "behind", maxAngleDeg: 20, maxDistance: 16 },
      requires: ["behind-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "behind" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "behind", visible: true }, { type: "jumpscare", figure: "behind" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "展望フロア",
          text: "翌朝、清掃員は展望フロアの三台の望遠鏡のコイン投入口に、昨夜の日付の入った古い百円玉が三枚入っているのを見た。\n望遠鏡はどれも、フロアの窓ではなく、塔の内側を向いていた。",
        },
      ],
    })),
  ],
};
