import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物園の閉園後の獣舎」の演出データ。
 * interact 連鎖、zone 発火、人影 juusha-hito / juusha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsuen-juusha-0eit",
  title: "動物園の閉園後の獣舎",
  intro: [
    "閉園後の獣舎。",
    "遠くで、遠吠え。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "閉園後の動物園。頭数を、数える。", duration: 5 },
        { type: "objective", text: "檻を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ori", label: "檻を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "ori" }, volume: 0.6 },
        { type: "subtitle", text: "檻の中の影を数える。八。もう一度、数える。九。", duration: 5 },
        { type: "objective", text: "餌桶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "eoke", label: "餌桶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "eoke" }, volume: 0.6 },
        { type: "subtitle", text: "餌桶の餌が、減っている。桶の縁に、人の手の脂。", duration: 5 },
        { type: "objective", text: "飼育日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nisshi", label: "飼育日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "飼育日誌の頭数が、書き換わっている。筆跡は、あなたの。", duration: 5 },
        { type: "objective", text: "足跡を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ashiato", label: "足跡を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "ashiato" }, volume: 0.6 },
        { type: "subtitle", text: "床の足跡が、獣のものから、素足の人のものへ、途中で、変わる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで、獣の唸り。園内に、いない動物の声。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "juusha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "檻の奥、四つん這いの人影。毛皮のような、髪。檻の鉄格子を、ゆっくり、舐めている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "juusha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "juusha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "juusha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "檻の扉が、軋んで開く。四つん這いの影が、あなたの背後へ、音もなく、まわり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "juusha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "juusha-hito2", visible: false },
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
        { type: "lights", group: "dz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "獣舎の鉄扉が、閉じる。檻の全部の扉が、ひとつずつ、開く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "juusha-hito2", visible: true },
        { type: "move", target: "juusha-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "juusha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juusha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juusha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物園の閉園後の獣舎",
          text: "「ごはん、まだ」\n翌朝、獣舎の頭数表に、あなたの名前が、飼育員ではなく、一頭として、書かれていた。",
        },
      ],
    })),
  ],
};
