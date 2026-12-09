import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「映写室のリール交換」の演出データ。
 * リール reel / 小窓 port / 映写機 projector / フィルム缶 cans の interact 連鎖、zone 発火の影、人影 projectionist / audience、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eisha-reel-imsn",
  title: "映写室のリール交換",
  intro: [
    "閉館後の名画座の映写室。",
    "フィルムの匂いと、機械の熱。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉館後の名画座の、映写室。最終回の、フィルムを、巻き戻す。映写機が、微かに、唸っている。", duration: 5 },
        { type: "objective", text: "リールを確かめる" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "reel", label: "リールを確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reel" }, volume: 0.5 },
        { type: "subtitle", text: "巻き戻しているのに、フィルムが、前へ、進んでいる。コマの一つに、この部屋が、写っている。", duration: 5 },
        { type: "objective", text: "小窓から客席を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "port", label: "小窓から客席を見る", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "port" }, volume: 0.5 },
        { type: "subtitle", text: "客席に、観客。最後列に、一人。スクリーンには、この映写室の中が、映っている。", duration: 5 },
        { type: "objective", text: "映写機を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "projector", label: "映写機を見る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "projector" }, volume: 0.7 },
        { type: "subtitle", text: "止めようとしても、止まらない。もう一度、小窓を、覗く。客席の人影が、一列、前に、座っている。", duration: 5 },
        { type: "objective", text: "フィルム缶を見る" },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 1.8 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後の、小窓から、光が、一瞬、差した。影が、あなたの、肩に、映った。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cans", label: "フィルム缶を見る", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cans" }, volume: 0.7 },
        { type: "subtitle", text: "缶の蓋に、手書きのラベル。「最終回　○○（あなたの名前）　上映中」", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "pr1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "projectionist", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "映写機の陰に、人影。あなたと、同じ、動きで、リールを、回している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "pr1-gone",
      when: { type: "lookAway", target: "projectionist", minAngleDeg: 70 },
      requires: ["pr1"],
      actions: [
        { type: "visible", target: "projectionist", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "audience", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小窓の、すぐ下に、観客の影。ずっと、前列から、移動してきた。顔の位置が、小窓の、高さ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "audience", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "audience", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "eisha", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "映写機の光が、消えた。スクリーンの音だけが、残った。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eisha", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "audience", visible: true },
        { type: "move", target: "audience", to: [0, 0, 6.5], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "audience", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "audience" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "audience" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "映写室のリール交換",
          text: "「上映、終了です」\n翌朝、名画座のフィルム缶には、見覚えのない最終回のリールが、一本、増えていた。再生すると、映写室で振り向く、あなたの顔で終わっていた。",
        },
      ],
    })),
  ],
};
