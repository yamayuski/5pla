import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「河川の水位観測所」の演出データ。
 * 水位計 suii → uryou → keihou → mado12 の interact 連鎖、zone 発火の増水、人影 zuburnure / zuburnure2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasen-kanri-tuk5",
  title: "河川の水位観測所",
  intro: [
    "台風の夜の観測所。",
    "遠くで、川の轟音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.04, 0.045], density: 0.04 },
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
        { type: "subtitle", text: "台風の夜。水位観測所で、水位を記録する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計は二メートルのまま。なのに、足元の水が、足首まで来ている。冷たい。", duration: 5 },
        { type: "objective", text: "雨量計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "uryou", label: "雨量計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uryou" }, volume: 0.6 },
        { type: "subtitle", text: "雨量計の記録紙。降雨量ゼロ。濡れているのは、観測所の、中だけ。", duration: 5 },
        { type: "objective", text: "サイレンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keihou", label: "サイレンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keihou" }, volume: 0.6 },
        { type: "subtitle", text: "警報サイレンが、ひとりでに、鳴る。違う。人の声が、「たすけて」と、伸ばして、いる。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado12", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mado12" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の水面に、無数の顔。全員、同じ方向を、見ている。この観測所を。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "床の水位が、膝まで上がる。観測所の明かりが、一斉に、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zuburnure", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の向こうの濁流の中に、立っている人影。流されない。水面から、胸だけを出して、観測所を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zuburnure", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zuburnure", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zuburnure2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が内側へ弾け、水と一緒に、ずぶ濡れの人影が、流れ込む。長い髪が、足首に絡みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zuburnure2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zuburnure2", visible: false },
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
        { type: "lights", group: "kk3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水の中から、這う音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zuburnure2", visible: true },
        { type: "move", target: "zuburnure2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zuburnure2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zuburnure2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zuburnure2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "河川の水位観測所",
          text: "「たすけて」\n翌朝、水位観測所の記録は、全て正常だった。床だけが濡れ、水たまりの中に、あなたの眼鏡が、沈んでいた。",
        },
      ],
    })),
  ],
};
