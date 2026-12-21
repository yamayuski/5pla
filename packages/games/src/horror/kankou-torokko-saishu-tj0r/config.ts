import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観光トロッコの最終点検」の演出データ。
 * interact 連鎖、zone 発火、人影 torokko-hito / torokko-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kankou-torokko-saishu-tj0r",
  title: "観光トロッコの最終点検",
  intro: [
    "夜の車庫。",
    "レールの軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の車庫。最終便を、点検する。", duration: 5 },
        { type: "objective", text: "客車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyakusha", label: "客車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyakusha" }, volume: 0.6 },
        { type: "subtitle", text: "客車の座席。さっき、空だったはずの席に、濡れた座面の跡。", duration: 5 },
        { type: "objective", text: "運転席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "untenseki", label: "運転席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "untenseki" }, volume: 0.6 },
        { type: "subtitle", text: "運転席の乗務員表に、見知らぬ名前。「本日の乗務員」の欄に、あなたの名。", duration: 5 },
        { type: "objective", text: "切符箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kippu", label: "切符箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kippu" }, volume: 0.6 },
        { type: "subtitle", text: "切符箱の中の切符が、すべて、「片道」。行き先は、同じ駅。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jikoku", label: "時刻表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "jikoku" }, volume: 0.6 },
        { type: "subtitle", text: "時刻表の最終便が、出発済みに、変わっている。まだ、誰も、乗っていない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで、警笛。線路の先の、トンネルから、鳴っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "torokko-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車両の窓辺に、帽子の人影。乗客のように、静かに座り、窓から、こちらを見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "torokko-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "torokko-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "torokko-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "トロッコが、ひとりでに、走り出す。座席の全員が、同時に、あなたの方へ、首を回す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "torokko-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "torokko-hito2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車庫のシャッターが、下りる。線路の向こう、トンネルの闇から、客車の灯りが、ゆっくり近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "torokko-hito2", visible: true },
        { type: "move", target: "torokko-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "torokko-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "torokko-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "torokko-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観光トロッコの最終点検",
          text: "「ご乗車、ありがとうございます」\n翌朝、最終便の客車には、あなたの席の背もたれに、手形が、ずらりと、並んでいた。",
        },
      ],
    })),
  ],
};
