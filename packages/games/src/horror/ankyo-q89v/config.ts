import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「暗渠」の演出データ。
 * 光 group shaft-1〜5、点検札 tag-1〜3、人影 walker / follower、梯子 ladder-sign。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ankyo-q89v",
  title: "暗渠",
  intro: [
    "街の下を流れる暗渠の、定期点検。",
    "点検札を確認しながら、突き当たりまで歩く。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 18] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.028 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "街の下の暗渠。ヘルメットのライトだけが頼りだ。", duration: 5 },
        { type: "objective", text: "点検札を確認しながら、突き当たりの梯子まで進む" },
      ],
    },
    {
      id: "tag1",
      when: { type: "interact", target: "tag-1", label: "点検札を見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "Ｎｏ．１。点検済。上に、光が五つ。", duration: 5 },
      ],
    },
    {
      id: "l1",
      when: { type: "zone", center: [0, 1.5, 9], radius: 2.5 },
      actions: [
        { type: "lights", group: "shaft-1", on: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "後ろの光が、一つ消えた。上のマンホールが閉められたように。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "walker",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "subtitle", text: "先の暗がりに、作業着の人影。……点検は、一人きりのはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "walker-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 60 },
      requires: ["walker"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "l2",
      when: { type: "zone", center: [0, 1.5, 15], radius: 2.5 },
      actions: [
        { type: "lights", group: "shaft-2", on: false },
        { type: "lights", group: "shaft-3", on: false },
        { type: "fog", density: 0.06, duration: 4 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "subtitle", text: "光が、二つ、続けて消えた。水音に、自分のものではない足音が混ざる。", duration: 5 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "tag2",
      when: { type: "interact", target: "tag-2", label: "点検札を見る", maxDistance: 3 },
      requires: ["l2"],
      actions: [
        { type: "subtitle", text: "Ｎｏ．２。……次の札は、Ｎｏ．５になっている。三と四は、最初から無かったことになっている。", duration: 5 },
      ],
    },
    {
      id: "follow",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "follower", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.7 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "背後の暗がりで、水を蹴る音。立っている人影が、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "follow-move",
      when: { type: "lookAway", target: "follower", minAngleDeg: 60 },
      requires: ["follow"],
      actions: [
        { type: "move", target: "follower", to: [0, 0, 16], duration: 4 },
        { type: "visible", target: "follower", visible: true },
      ],
    },
    {
      id: "l3",
      when: { type: "zone", center: [0, 1.5, 24], radius: 2.5 },
      actions: [
        { type: "lights", group: "shaft-4", on: false },
        { type: "lights", group: "shaft-5", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "最後の光が、閉ざされた。梯子はもうすぐだ。", duration: 4 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "梯子まで走る" },
      ],
    },
    {
      id: "ladder",
      when: { type: "interact", target: "ladder-sign", label: "梯子を掴む", maxDistance: 3 },
      requires: ["l3"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "follower", visible: true },
        { type: "move", target: "follower", to: [0, 0, 33.5], duration: 1.2 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "梯子の一段目に手をかけた瞬間、背後の水音が止まった。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 260 },
      unless: ["ladder", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "follower", visible: true },
        { type: "move", target: "follower", to: [0, 0, 33], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "follower", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["ladder", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "暗渠",
          text: "地上に出ると、点検口の蓋は閉まっていた。\n入場記録は一名。退場記録は、毎晩、一名分だけ多く書かれている。",
        },
      ],
    })),
  ],
};
