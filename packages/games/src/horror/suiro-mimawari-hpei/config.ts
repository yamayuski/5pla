import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「田んぼの水回り」の演出データ。
 * interact 連鎖、zone 発火、人影 noufu / noufu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suiro-mimawari-hpei",
  title: "田んぼの水回り",
  intro: [
    "夜の水田。",
    "遠くで、水の落ちる音。",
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
        { type: "subtitle", text: "夜の水田。畦道を歩き、水口を見回る。", duration: 5 },
        { type: "objective", text: "水口を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mizuguchi", label: "水口を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mizuguchi" }, volume: 0.6 },
        { type: "subtitle", text: "水口の水が、逆流している。水面に、白い指先が、ひとつ、浮かぶ。", duration: 5 },
        { type: "objective", text: "農具の棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dogu", label: "農具の棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dogu" }, volume: 0.6 },
        { type: "subtitle", text: "農具の鍬の刃に、乾いていない泥。さっきまで、誰かが、使っていた。", duration: 5 },
        { type: "objective", text: "畦の杭を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kui", label: "畦の杭を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kui" }, volume: 0.6 },
        { type: "subtitle", text: "畦の杭に、麻縄。縄の結び目が、人の首の高さで、輪になっている。", duration: 5 },
        { type: "objective", text: "揚水ポンプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pump", label: "揚水ポンプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが、勝手に、動き出す。吸い上げているのは、水ではない、ぬるい何か。", duration: 5 },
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
        { type: "subtitle", text: "蛙の声が、一斉に、止む。水の流れる音だけが、残る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "noufu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畦の向こうに、泥だらけの農夫。田の中に、膝まで浸かり、ゆっくり、何かを、植え続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "noufu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "noufu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "noufu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "田の水面から、無数の腕が、一斉に突き上がる。泥まみれの農夫が、鍬を振り上げ、駆け寄ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "noufu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "noufu2", visible: false },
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
        { type: "lights", group: "sm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畦道の泥が、柔らかく、足を取る。来た道が、水に沈んでいく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "noufu2", visible: true },
        { type: "move", target: "noufu2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "noufu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noufu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noufu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "田んぼの水回り",
          text: "「根付いたな」\n翌朝、田の隅に、新しい苗が一本。人の背丈ほどに、育っていた。",
        },
      ],
    })),
  ],
};
