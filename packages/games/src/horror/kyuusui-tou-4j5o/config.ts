import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「団地の給水塔」の演出データ。
 * ポンプ盤 pump → gauge → rung → lid の interact 連鎖、zone 発火の窓灯、人影 jumin / mizu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuusui-tou-4j5o",
  title: "団地の給水塔",
  intro: [
    "停電した団地。",
    "遠くで、犬が、吠える。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.025 },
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
        { type: "subtitle", text: "停電の夜。団地の屋上で、ポンプを再起動する。", duration: 5 },
        { type: "objective", text: "ポンプ盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "pump", label: "ポンプ盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプの表示が、「満水」。水は、ずっと、足りないはずなのに。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gauge", label: "水位計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gauge" }, volume: 0.6 },
        { type: "subtitle", text: "水位計の針が、振り切れる。貯水槽の中から、壁を叩く、音。", duration: 5 },
        { type: "objective", text: "梯子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rung", label: "梯子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "rung" }, volume: 0.6 },
        { type: "subtitle", text: "梯子の段に、濡れた手形。上へ、ではなく、下へ向かって。", duration: 5 },
        { type: "objective", text: "蓋を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "lid", label: "蓋を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "lid" }, volume: 0.6 },
        { type: "subtitle", text: "貯水槽の蓋の隙間から、水が、あふれ出す。髪の毛と、一緒に。", duration: 5 },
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
        { type: "subtitle", text: "団地の窓の灯りが、一つずつ、屋上を向く。ポンプが、勝手に、回る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jumin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋上の縁に、パジャマの住人。柵の外側を向いて、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jumin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jumin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "貯水槽の蓋が、持ち上がる。ずぶ濡れの人影が、這い出して、足元に、水の跡を引く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizu", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "貯水槽から、水を叩く、足音がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizu", visible: true },
        { type: "move", target: "mizu", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "団地の給水塔",
          text: "「断水のお知らせ」\n翌朝、団地は断水した。貯水槽の底から、パジャマ姿の、あなたが、見つかった。腕には、梯子の錆が、残っていた。",
        },
      ],
    })),
  ],
};
