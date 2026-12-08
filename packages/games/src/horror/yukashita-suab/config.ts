import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「床下点検」の演出データ。
 * ライト group lamp、柱の札 tag-1〜4、人影 crawler / front、扉 hatch。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yukashita-suab",
  title: "床下点検",
  intro: [
    "築五十年の家の床下点検。点検口から、這って潜り込む。",
    "狭くて暗い。ライトだけが頼りだ。",
  ],
  spawn: { position: [0, 1.4, 1.0], lookAt: [0, 1.3, 12] },
  fog: { color: [0.04, 0.03, 0.03], density: 0.04 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.05,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.2 },
        { type: "subtitle", text: "点検口から、床下に潜った。天井が、肩のすぐ上にある。", duration: 5 },
        { type: "objective", text: "柱を確かめながら、奥の点検口まで進む" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tag-1", label: "柱の札を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "柱一。次は、柱二。……白アリの跡は、ない。", duration: 5 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tag-2", label: "柱の札を読む", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "subtitle", text: "柱二。次の柱は、四。……三は、どこへ行った。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "knee",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "背後で、土を擦る音。自分の膝と、同じリズムで。", duration: 4 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tag-3", label: "柱の札を読む", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "subtitle", text: "柱四。その次は、七。……札が、飛ぶたびに、通路が長くなる。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "crawler",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "crawler", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "来た方の暗がりで、ライトに反射する目。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "crawler-move",
      when: { type: "lookAway", target: "crawler", minAngleDeg: 60 },
      requires: ["crawler"],
      actions: [
        { type: "move", target: "crawler", to: [0, 0, 10], duration: 6 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lamp", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.07, duration: 4 },
        { type: "subtitle", text: "ライトが消えた。暗闇で、膝の音が、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 4 },
      actions: [
        { type: "lights", group: "lamp", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "front", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "前方、点検口の下に、髪の長い人が、膝をついている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "点検口まで進む" },
      ],
    },
    {
      id: "hatch",
      when: { type: "interact", target: "hatch-sign", label: "点検口を押す", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "door", door: "hatch", state: "unlock" },
        { type: "door", door: "hatch", state: "open" },
        { type: "visible", target: "front", visible: true },
        { type: "move", target: "front", to: [0, 0, 23], duration: 1.0 },
        { type: "sound", sound: "slam", at: { node: "hatch" }, volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "蓋が、開いた。……すぐ目の前に、顔。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["hatch", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "front", visible: true },
        { type: "move", target: "front", to: [0, 0, 23], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "front", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["hatch", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "床下点検",
          text: "点検報告書には「異常なし」と書かれた。\n依頼した家主は言った。「うちには、床下に入れる穴なんて、ないんですが」",
        },
      ],
    })),
  ],
};
