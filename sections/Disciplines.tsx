import { media } from "@/data/images";
import FeaturePanel from "@/components/FeaturePanel";

/**
 * The three discipline panels, rendered from one component with alternating
 * image sides and one dark panel in the middle to break the rhythm.
 *
 * All copy below is drawn from the academy's published description of what it
 * teaches — nothing about syllabus, fees or timings is invented.
 */
export function KathakPanel() {
  return (
    <FeaturePanel
      id="kathak"
      index="02"
      marker="Kathak"
      headingLines={["The", "footwork", "first."]}
      lead="Taraana was built to promote 'Shudh' — pure — Kathak in a social and educational context, and to develop a systematic dance training programme around it. Training follows the Jaipur and Lucknow gharanas."
      points={[
        {
          label: "Group classes",
          body: "Open to all levels and age groups, from complete beginners to dancers with prior training.",
        },
        {
          label: "One-on-one",
          body: "Personalised sessions for students who want to work at their own pace or prepare for performance.",
        },
        {
          label: "Ages 6 to 60",
          body: "There is no maximum age. Students of differing backgrounds train together on the same floor.",
        },
      ]}
      primary={media.kathakPortrait02}
      secondary={[media.kathakTatkar, media.ghungroo01]}
      imageSide="right"
      ctaLabel="Enquire about Kathak"
    />
  );
}

export function MusicPanel() {
  return (
    <FeaturePanel
      id="music"
      index="03"
      marker="Hindustani Music"
      headingLines={["Rhythm", "trains", "the ear."]}
      lead="Hindustani vocal sits alongside the dance floor, because a Kathak dancer's sense of laya and taal is built as much by listening as by moving. Tabla and sitar are taught through workshops and on request."
      points={[
        {
          label: "Hindustani Vocal",
          body: "Group classes for all levels and age groups, plus personalised one-on-one sessions.",
        },
        {
          label: "Tabla / Sitar",
          body: "Workshops through the year, with one-on-one classes offered on request.",
        },
        {
          label: "Laya & Taal",
          body: "Understanding the proper execution of laya and taal is one of the stated aims of training here.",
        },
      ]}
      primary={media.vocal06}
      secondary={[media.tablaDetail01, media.sitar01]}
      imageSide="left"
      tone="char"
      ctaLabel="Enquire about music"
    />
  );
}

export function YogaPanel() {
  return (
    <FeaturePanel
      id="yoga"
      index="04"
      marker="Yoga"
      headingLines={["A body", "built", "for it."]}
      lead="Yoga for dance is an integral part of every regular class at Taraana, not an add-on. Separate yoga courses are also open to anyone who wants them, dancer or not."
      points={[
        {
          label: "Built into class",
          body: "Yoga for dance specifically is part of the regular training, not a separate commitment.",
        },
        {
          label: "Standalone courses",
          body: "Dedicated yoga courses are available for those who may be interested.",
        },
        {
          label: "What it develops",
          body: "Flexibility, posture and alignment of the body — alongside the destressing the academy names as a goal of its practice.",
        },
      ]}
      primary={media.yogaDancer01}
      secondary={[media.yogaDancer04, media.yogaClass01]}
      imageSide="right"
      ctaLabel="Enquire about yoga"
    />
  );
}
