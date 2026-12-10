import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「浄水場の監視室」の演出データ。
 * モニター suishitsu → chinden → yakuhin → bin2 の interact 連鎖、zone 発火の配管音、人影 sagyoin2 / mizuko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jousuijo-kanshi-3s0d",
  title: "浄水場の監視室",
  intro: [
    "無人の浄水場。",
    "配管の水の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.035, 0.045, 0.05], density: 0.025 },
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
        { type: "subtitle", text: "無人の浄水場。夜間の水質チェックをする。", duration: 5 },
        { type: "objective", text: "水質モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suishitsu", label: "水質モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suishitsu" }, volume: 0.6 },
        { type: "subtitle", text: "水温が、三十六度。人の体温。濁度の波形が、呼吸のリズム。", duration: 5 },
        { type: "objective", text: "沈殿池の窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chinden", label: "沈殿池の窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chinden" }, volume: 0.6 },
        { type: "subtitle", text: "沈殿池に、黒い影が、浮かぶ。仰向けで、顔が、こちらに、向いている。", duration: 5 },
        { type: "objective", text: "薬品棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yakuhin", label: "薬品棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "薬品棚のラベルが、全て、「塩素」。瓶の中は、髪の毛。", duration: 5 },
        { type: "objective", text: "サンプル瓶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bin2", label: "サンプル瓶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "bin2" }, volume: 0.6 },
        { type: "subtitle", text: "サンプル瓶の水の中で、小さな指が、内側から、ガラスを、叩く。", duration: 5 },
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
        { type: "subtitle", text: "配管が、一斉に、鳴る。蛇口から、濁った水が、勝手に、流れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の沈殿池の縁に、立つ人影。水面に、足先だけ、浸している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizuko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "沈殿池の窓の下から、水草をまとった人影。髪から、濁った水が、床に、広がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizuko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizuko", visible: false },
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
        { type: "lights", group: "js", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "沈殿池の水音が、足音に、変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "js", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizuko", visible: true },
        { type: "move", target: "mizuko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizuko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizuko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "浄水場の監視室",
          text: "「水質　基準適合」\n翌朝、町の蛇口から、少しぬるい水が出た。誰も、気に留めなかった。浄水場の監視日誌の最後は、あなたの字で、「異常なし」だった。",
        },
      ],
    })),
  ],
};
