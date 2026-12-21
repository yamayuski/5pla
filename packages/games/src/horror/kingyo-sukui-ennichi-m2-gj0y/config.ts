import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「金魚すくいの最後の一匹」の演出データ。
 * interact 連鎖、zone 発火、人影 ki-hito / ki-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kingyo-sukui-ennichi-m2-gj0y",
  title: "金魚すくいの最後の一匹",
  intro: [
    "祭りのあとの縁日。",
    "遠い、盆踊りの太鼓。",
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
        { type: "subtitle", text: "祭りのあとの縁日。ひとり、残っている。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suisou", label: "水槽を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suisou" }, volume: 0.6 },
        { type: "subtitle", text: "ポイが、水に、触れた瞬間、溶ける。水面に、浴衣の少女の、顔が、浮かんで、消える。", duration: 5 },
        { type: "objective", text: "ポイを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "poi", label: "ポイを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "poi" }, volume: 0.6 },
        { type: "subtitle", text: "水槽の底に、小銭が、無数に。「かえして」と、刻まれた、百円玉。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、水面に映る。映っている提灯の数が、実際より、一つ、多い。", duration: 5 },
        { type: "objective", text: "屋台の幕を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "maku", label: "屋台の幕を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "maku" }, volume: 0.6 },
        { type: "subtitle", text: "屋台の幕の裏から、浴衣の袖が、ひらひら。笑い声は、幼い。", duration: 5 },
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
        { type: "subtitle", text: "水槽の中の金魚が、一匹、ぴたりと、止まる。目が、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ki-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋台の幕の前、狐面をつけた浴衣の人影。袋に入れた、金魚を、ひとつ、ひとつ、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ki-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ki-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ki-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "狐面が、水の中の金魚のように、ぱくぱくと、口を動かす。「あなたは、もう、すくわれたよ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ki-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ki-hito2", visible: false },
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
        { type: "lights", group: "ki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "縁日の出口の提灯が、一つ、また一つ、水面に、落ちていく。通路が、水浸しに。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ki-hito2", visible: true },
        { type: "move", target: "ki-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ki-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ki-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ki-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "金魚すくいの最後の一匹",
          text: "「つかまえた。今度は、あなたの番」\n翌朝、金魚すくいの水槽に、赤い金魚が一匹。ひれの形が、人の指のようだった。",
        },
      ],
    })),
  ],
};
