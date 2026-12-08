import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「肝試し」の演出データ。
 * 道の灯り group path、祠の灯り group shrine、チェックポイントの看板 cp1〜5 と last（interact）、人影 kid-a / kid6。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kimodameshi-xsyu",
  title: "肝試し",
  intro: [
    "林間学校、二日目の夜。班ごとに裏山の小道を歩く肝試し。",
    "名札を五枚拾って戻ること。……班は五人のはず。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.02, 0.04, 0.03], density: 0.022 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.2 },
        { type: "subtitle", text: "先生「班は五人。名札を五枚、拾ってきなさい」……あなた以外の四人は、先に行ってしまった。", duration: 5 },
        { type: "objective", text: "チェックポイントの名札を順に集める" },
      ],
    },
    {
      id: "get1",
      when: { type: "interact", target: "cp1", label: "名札を拾う", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ひとり目。……『あおい』。前の班が、置いたまま行ったのだろうか。", duration: 5 },
      ],
    },
    {
      id: "get2",
      when: { type: "interact", target: "cp2", label: "名札を拾う", maxDistance: 3 },
      requires: ["get1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ふたり目。『けんた』。机の上に、濡れた手形が残っている。", duration: 5 },
        { type: "visible", target: "kid-a", visible: true },
      ],
    },
    {
      id: "get3",
      when: { type: "interact", target: "cp3", label: "名札を拾う", maxDistance: 3 },
      requires: ["get2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "三枚目。『ひなた』。遠くで、子どもが笑った。", duration: 5 },
        { type: "visible", target: "kid-a", visible: false },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "get4",
      when: { type: "interact", target: "cp4", label: "名札を拾う", maxDistance: 3 },
      requires: ["get3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "四枚目。『りく』。名札の裏に、爪の跡。", duration: 5 },
        { type: "lights", group: "path", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "heartbeat", bpm: 100 },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "get5",
      when: { type: "interact", target: "cp5", label: "名札を拾う", maxDistance: 3 },
      requires: ["get4"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "五枚目。『ゆうと』。……これで五人。のはず。", duration: 5 },
        { type: "heartbeat", bpm: 112 },
        { type: "fog", density: 0.08, duration: 5 },
        { type: "drone", level: 0.22 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "objective", text: "終点の祠へ。六人目の名札は、そこにある" },
      ],
    },
    {
      id: "seen-a",
      when: { type: "look", target: "kid-a", maxAngleDeg: 25, maxDistance: 14 },
      requires: ["get2"],
      unless: ["get3"],
      actions: [
        { type: "subtitle", text: "道の先の子が、動かない。班の誰かだろうか。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "auto3",
      when: { type: "time", at: 100 },
      unless: ["get3"],
      actions: [
        { type: "subtitle", text: "道の先の灯りが、一つずつ、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "auto5",
      when: { type: "time", at: 190 },
      unless: ["get5"],
      actions: [
        { type: "lights", group: "path", on: false },
        { type: "fog", density: 0.08, duration: 5 },
        { type: "subtitle", text: "先生のスタートの笛が、もう一度、鳴った。", duration: 5 },
      ],
    },
    {
      id: "last-card",
      when: { type: "interact", target: "last", label: "名札を見る", maxDistance: 3 },
      requiresAny: ["get5", "auto5"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "shrine", on: true },
        { type: "visible", target: "kid6", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "名札には、『あなた』と書かれている。……名札を戻した手が、子どもの手に重なっている。", duration: 5 },
      ],
    },
    {
      id: "last-auto",
      when: { type: "time", at: 240 },
      unless: ["last-card", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "shrine", on: true },
        { type: "visible", target: "kid6", visible: true },
        { type: "face", target: "kid6" },
        { type: "sound", sound: "giggle", at: { node: "kid6" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "祠の脇に、六人目が立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kid6", maxAngleDeg: 24, maxDistance: 16 },
      requiresAny: ["last-card", "last-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kid6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "肝試し",
          text: "翌朝の点呼で、班は五人だった。\n名簿は五人分。けれど、先生だけが、六人目の名前を、ずっと呼び続けていた。",
        },
      ],
    })),
  ],
};
