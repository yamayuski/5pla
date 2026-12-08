import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「吊り橋」の演出データ。
 * 橋の照明 group bridge、小屋の照明 group hut、子どもの人影 kid1〜kid3、背の高い人影 tall。フック：relabel（標識が戻る）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsuribashi-iuqu",
  title: "吊り橋",
  intro: [
    "山あいの観光吊り橋。閉園間際、霧が出てきた。",
    "向こう岸の小屋まで、あと40メートル。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.5, 20] },
  fog: { color: [0.05, 0.06, 0.08], density: 0.03 },
  ambient: { intensity: 0.14, color: [0.7, 0.8, 0.95] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.07,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.25 },
        { type: "subtitle", text: "谷底から風が吹き上げる。板が一歩ごとに、きしむ。", duration: 5 },
        { type: "objective", text: "吊り橋を渡りきる" },
      ],
    },
    {
      id: "kid1-on",
      when: { type: "time", at: 22 },
      actions: [
        { type: "visible", target: "kid1", visible: true },
        { type: "sound", sound: "giggle", at: { node: "kid1" }, volume: 0.35 },
        { type: "subtitle", text: "前を、黄色い服の子どもが歩いている。親は、見当たらない。", duration: 5 },
      ],
    },
    {
      id: "kid1-seen",
      when: { type: "look", target: "kid1", maxAngleDeg: 28, maxDistance: 25 },
      requires: ["kid1-on"],
      actions: [
        { type: "heartbeat", bpm: 72 },
        { type: "subtitle", text: "声をかけようとして、やめた。足音が、していない。", duration: 5 },
      ],
    },
    {
      id: "kid1-swap",
      when: { type: "lookAway", target: "kid1", minAngleDeg: 75 },
      requires: ["kid1-seen"],
      actions: [
        { type: "visible", target: "kid1", visible: false },
        { type: "visible", target: "kid2", visible: true },
        { type: "sound", sound: "creak", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "sign-wrong",
      when: { type: "time", at: 85 },
      actions: [
        { type: "custom", name: "relabel" },
        { type: "sound", sound: "static", at: "player", volume: 0.3 },
        { type: "fog", density: 0.06, duration: 6 },
        { type: "subtitle", text: "さっき通り過ぎた標識が、また「あと30m」と言っている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "kid2-seen",
      when: { type: "look", target: "kid2", maxAngleDeg: 28, maxDistance: 25 },
      requires: ["kid1-swap"],
      actions: [
        { type: "subtitle", text: "さっきより、近い。距離は変わらないはずなのに。", duration: 5 },
      ],
    },
    {
      id: "kid2-swap",
      when: { type: "lookAway", target: "kid2", minAngleDeg: 75 },
      requires: ["kid2-seen"],
      actions: [
        { type: "visible", target: "kid2", visible: false },
        { type: "visible", target: "kid3", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "rope",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "bridge", on: true },
        { type: "shake", intensity: 0.04, duration: 2.5 },
        { type: "sound", sound: "creak", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "背後で、ロープの切れる音。振り返っても、来た道は霧に消えている。", duration: 6 },
        { type: "drone", level: 0.25 },
        { type: "fog", density: 0.1, duration: 6 },
        { type: "heartbeat", bpm: 112 },
        { type: "objective", text: "前へ進む。小屋の灯りまで" },
      ],
    },
    {
      id: "kid3-face",
      when: { type: "time", at: 175 },
      requires: ["rope"],
      actions: [
        { type: "face", target: "kid3" },
        { type: "sound", sound: "whisper", at: { node: "kid3" }, volume: 0.6 },
        { type: "subtitle", text: "子どもが振り向いた。顔のあたりだけ、霧が濃い。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "hut-lit",
      when: { type: "time", at: 205 },
      requires: ["rope"],
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "visible", target: "kid3", visible: false },
        { type: "visible", target: "tall", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "小屋の灯りが点いた。入口に、子どもの親らしき背の高い人影。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "tall-face",
      when: { type: "after", trigger: "hut-lit", delay: 8 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "tall" },
        { type: "sound", sound: "whisper", at: { node: "tall" }, volume: 0.7 },
        { type: "subtitle", text: "「……おそかったね」", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tall", maxAngleDeg: 22, maxDistance: 26 },
      requiresAny: ["hut-lit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tall" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "吊り橋",
          text: "翌朝、橋のたもとで揃えられた靴が見つかった。\n大人用と、子ども用。「渡り40m」の標識は、44mに書き換えられていた。",
        },
      ],
    })),
  ],
};
