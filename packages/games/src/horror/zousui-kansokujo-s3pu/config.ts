import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「増水の河川観測所」の演出データ。
 * interact 連鎖、zone 発火、人影 zou-hito / zou-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zousui-kansokujo-s3pu",
  title: "増水の河川観測所",
  intro: [
    "大雨の夜。",
    "川の音が、轟く。",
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
        { type: "subtitle", text: "大雨の夜。川の水位を、記録する。", duration: 5 },
        { type: "objective", text: "水位標を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suiihyo", label: "水位標を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suiihyo" }, volume: 0.6 },
        { type: "subtitle", text: "記録紙の波形が、乱れている。筆跡のような、乱れ方。「たすけて」と、読める。", duration: 5 },
        { type: "objective", text: "記録紙を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kiroku2", label: "記録紙を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kiroku2" }, volume: 0.6 },
        { type: "subtitle", text: "雨量計の水が、赤い。降った雨では、ない。", duration: 5 },
        { type: "objective", text: "雨量計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "uryou", label: "雨量計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "uryou" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、声。「水位、観測所の、床まで」。今の、あなたの、声。", duration: 5 },
        { type: "objective", text: "非常用無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "radio", label: "非常用無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "川の中の人影が、岸に、上がってくる。一人、また一人。", duration: 5 },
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
        { type: "subtitle", text: "水位が、一・八から、二・一。雨は、弱まったのに、ぐんぐん、上がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zou-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、増水した川の流れの中に、腰まで浸かった、人影が、立っている。流れに、逆らって。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zou-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zou-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zou-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "川が、観測所を、飲み込む。水の中から、濡れた人影が、窓を、突き破って、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zou-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zou-hito2", visible: false },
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
        { type: "lights", group: "zk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "観測所の戸が、水圧で、閉まる。床から、水が、じわじわ、せり上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zou-hito2", visible: true },
        { type: "move", target: "zou-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zou-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zou-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zou-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "増水の河川観測所",
          text: "「いっしょに、ながれよう」\n翌朝、増水した川の岸に、観測所の記録紙が、一枚。あなたの名前で、水位が、終わっていた。",
        },
      ],
    })),
  ],
};
