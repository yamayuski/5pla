import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間清掃の見落とし」の演出データ。
 * カート cart / モップ bucket の interact 連鎖、人影 worker / boss、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seisou-yakan-46dj",
  title: "夜間清掃の見落とし",
  intro: [
    "オフィスビルの夜間清掃。",
    "床の水跡が、天井の灯りを、返している。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 9] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間清掃のアルバイト初日。カートを押して、フロアの床を拭いていく。", duration: 5 },
        { type: "objective", text: "カートから道具を出す" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cart", label: "道具を出す", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cart" }, volume: 0.5 },
        { type: "subtitle", text: "チェック表の「済 ○」が、一つ、増えている。まだ、何も拭いていない。", duration: 5 },
        { type: "objective", text: "モップをかける" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "bucket", label: "モップをかける", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "拭き終わった床に、濡れた足跡。あなたと同じ靴のサイズ。歩いてきた方向とは、逆向きに。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際で、別の清掃員が、窓を拭いている。同じ制服。同じ背格好。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b2",
      when: { type: "interact", target: "bucket", label: "もう一度、モップをかける", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "足跡は、あなたの足の動きに、半歩、先行している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "bo1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "boss", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の部長席に、人影。こちらを向いたまま、動かない。デスクには、誰もいないはず。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "bo1-gone",
      when: { type: "lookAway", target: "boss", minAngleDeg: 70 },
      requires: ["bo1"],
      actions: [
        { type: "visible", target: "boss", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "office", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "チェック表が、全部「済」に、なった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "office", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "boss", visible: true },
        { type: "move", target: "boss", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "boss", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boss" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boss" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間清掃の見落とし",
          text: "「まだ、拭き残しが、一か所」\n翌朝、清掃会社の記録には、清掃員の人数が、一人、多く記されていた。",
        },
      ],
    })),
  ],
};
