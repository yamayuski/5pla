import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水道局のポンプ場」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyo5 / sagyo6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suido-pump-nr2r",
  title: "水道局のポンプ場",
  intro: [
    "水道局の地下ポンプ場。",
    "遠くで、水の流れる音。",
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
        { type: "subtitle", text: "夜の水道局。地下のポンプ場を、巡視する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計の針が、「七」を指す。今夜の、巡視員の数は、一人のはず。", duration: 5 },
        { type: "objective", text: "配水弁を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ben3", label: "配水弁を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ben3" }, volume: 0.6 },
        { type: "subtitle", text: "配水弁の標識が、全て、書き換えられている。「開けるな」。", duration: 5 },
        { type: "objective", text: "ポンプを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pump4", label: "ポンプを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "pump4" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが、止まっているのに、水が、流れ続けている。人の声を、運びながら。", duration: 5 },
        { type: "objective", text: "巡視簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "junshi", label: "巡視簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "junshi" }, volume: 0.6 },
        { type: "subtitle", text: "巡視簿の最後のページ。昨日までの署名は、全て、同じ字。あなたの。", duration: 5 },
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
        { type: "subtitle", text: "水音が、一度、止まる。管の中を、何かが、遡っていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyo5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "配水管の脇に、作業服の人影。膝まで水に浸かったまま、バルブを、回し続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyo5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyo5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyo6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "足元の水が、一気に、せり上がる。作業服の群れが、水面から、次々、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyo6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyo6", visible: false },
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
        { type: "lights", group: "sp", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "管の奥から、金属を叩く音。一定の間隔で、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyo6", visible: true },
        { type: "move", target: "sagyo6", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyo6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyo6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyo6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水道局のポンプ場",
          text: "「配水、再開」\n翌朝、市内の水道水から、微かな、人の声がしたという。聞き取れた者は、全員、名前を呼ばれていた。",
        },
      ],
    })),
  ],
};
