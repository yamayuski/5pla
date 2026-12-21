import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「解体予定の旅館の大広間」の演出データ。
 * リスト list3 → zabuton2 → enkai → fusuma4 の interact 連鎖、zone 発火の三味線、人影 enkaikyaku / enkaikyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaitai-genba-cy2s",
  title: "解体予定の旅館の大広間",
  intro: [
    "解体予定の旅館。",
    "遠くで、重機の、仮置きの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.035 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "明日解体される旅館の大広間。残置物を、確認する。", duration: 5 },
        { type: "objective", text: "残置物リストを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "list3", label: "残置物リストを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "list3" }, volume: 0.6 },
        { type: "subtitle", text: "リストの最後に、手書き。「宴会客　全員、残置」。人数欄は、空白。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zabuton2", label: "座布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zabuton2" }, volume: 0.6 },
        { type: "subtitle", text: "座布団の列が、あなたの方へ、向きを変えている。全て、人の座った形に、凹んでいる。", duration: 5 },
        { type: "objective", text: "宴会膳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "enkai", label: "宴会膳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "enkai" }, volume: 0.6 },
        { type: "subtitle", text: "宴会膳に、冷めたはずの、料理。箸が、あなたの席だけ、整えられている。", duration: 5 },
        { type: "objective", text: "襖絵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fusuma4", label: "襖絵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "fusuma4" }, volume: 0.6 },
        { type: "subtitle", text: "襖絵の宴会の人々が、一人ずつ、こちらを、向いていく。盃が、あなたに、差し出される。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかから、三味線と、笑い声。大広間の灯りが、宴会のように、明るくなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "enkaikyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "大広間の隅の宴席に、浴衣の客。盃を、傾けたまま、何時間も、動かない。盃は、空。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "enkaikyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "enkaikyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "enkaikyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "襖絵の宴会の人々が、絵から、抜け出す。全員が、盃を持って、あなたを、囲む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "enkaikyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "enkaikyaku2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "kg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "笑い声が、止まる。全ての盃が、置かれる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "enkaikyaku2", visible: true },
        { type: "move", target: "enkaikyaku2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "enkaikyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enkaikyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enkaikyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "解体予定の旅館の大広間",
          text: "「一献、どうぞ」\n翌朝、解体された旅館の瓦礫の中から、宴会膳が一つ、無傷で見つかった。膳の名札は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
