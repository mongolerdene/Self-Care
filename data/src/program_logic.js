/**
 * Self-Care Program Logic
 * - Цусны даралт (mmHg) ба сахарын (mmol/L) үнэлгээ
 * - 7–21 хоногийн тойрог хэмжилт ба суух/идэвхийн тооцоо
 * - Хэрэглэгчийн ахиц ба дадалд суурилсан шат ахиулах дүрэм
 */

export function evaluateBloodPressure(systolic, diastolic) {
  if (systolic >= 180 || diastolic >= 120) {
    return {
      level: "crisis",
      label: "Маш өндөр / Яаралтай анхаарах түвшин",
      intensityCap: "rest_or_gentle_breathing",
      note: "Дасгал хийхээс өмнө эмчид хандах эсвэл тайван амрах нь зүйтэй."
    };
  }
  if (systolic >= 140 || diastolic >= 90) {
    return {
      level: "high",
      label: "Өндөр даралт",
      intensityCap: "low_impact",
      note: "Хэт хүчтэй хүчний ачаалал, амьсгаа түгжих хөдөлгөөнөөс зайлсхийж, хөнгөн алхалт/сунгалт хийнэ."
    };
  }
  if (systolic >= 120 || diastolic >= 80) {
    return {
      level: "elevated",
      label: "Бага зэрэг нэмэгдсэн",
      intensityCap: "moderate_controlled",
      note: "Дунд зэргийн хэмнэлтэй, амьсгалаа жигд барьсан дасгалууд тохиромжтой."
    };
  }
  if (systolic < 90 || diastolic < 60) {
    return {
      level: "low",
      label: "Нам даралт",
      intensityCap: "gentle_gradual",
      note: "Сууснаас босох, байрлал солихдоо аажуу хөдөлж, усны хэрэглээгээ шалгаарай."
    };
  }
  return {
    level: "normal",
    label: "Хэвийн",
    intensityCap: "standard",
    note: "Үндсэн хөтөлбөрийн дагуу ачааллыг хэвийн төлөвлөнө."
  };
}

export function evaluateBloodSugar(mmolPerL, context = "fasting") {
  const isFasting = context === "fasting";
  if (mmolPerL < 3.9) {
    return {
      level: "low",
      label: "Сахар багассан түвшин",
      intensityCap: "rest_or_gentle",
      note: "Шинж тэмдэг байгаа эсэхийг анзаарч, биеийн байдлаа тогтворжуулсны дараа хөнгөн хөдөлгөөн хийнэ."
    };
  }
  if (isFasting && mmolPerL >= 7.0) {
    return {
      level: "high_fasting",
      label: "Өлөн үеийн сахар өндөр",
      intensityCap: "low_to_moderate",
      note: "Хооллолт ба дасгалын хэмнэлийг зөөлөн эхлүүлж, шаардлагатай бол эмчийн зөвлөгөөтэй уялдуулна."
    };
  }
  if (!isFasting && mmolPerL >= 11.1) {
    return {
      level: "high_post_meal",
      label: "Хоолны дараах сахар өндөр",
      intensityCap: "light_walk_first",
      note: "10–15 минутын хөнгөн алхалт эсвэл сунгалтаар эхлүүлэх нь зүйтэй."
    };
  }
  return {
    level: "normal",
    label: "Хэвийн бүс",
    intensityCap: "standard",
    note: "Хөтөлбөрийн үндсэн ачаалал тохиромжтой."
  };
}

export function calculateCycleSummary(measurements = [], sittingMinutesAvg = 0) {
  const days = Math.min(21, Math.max(7, measurements.length || 7));
  const first = measurements[0] || {};
  const last = measurements[measurements.length - 1] || {};

  const waistDeltaCm =
    typeof first.waistCm === "number" && typeof last.waistCm === "number"
      ? Number((last.waistCm - first.waistCm).toFixed(1))
      : null;

  const weightDeltaKg =
    typeof first.weightKg === "number" && typeof last.weightKg === "number"
      ? Number((last.weightKg - first.weightKg).toFixed(1))
      : null;

  let sittingRisk = "low";
  if (sittingMinutesAvg >= 480) {
    sittingRisk = "high";
  } else if (sittingMinutesAvg >= 300) {
    sittingRisk = "moderate";
  }

  return {
    cycleDays: days,
    waistDeltaCm,
    weightDeltaKg,
    sittingMinutesAvg,
    sittingRisk
  };
}

export function recommendNextStage({
  currentStage = 1,
  completedSessionsRatio = 0,
  feedback = "just_right",
  healthCap = "standard"
}) {
  if (healthCap === "rest_or_gentle_breathing" || healthCap === "rest_or_gentle") {
    return {
      nextStage: Math.max(1, currentStage - 1),
      action: "hold_or_step_down",
      reason: "Эрүүл мэндийн үзүүлэлт түр амрах эсвэл маш хөнгөн горимд байхыг шаардаж байна."
    };
  }

  if (feedback === "too_hard" || completedSessionsRatio < 0.5) {
    return {
      nextStage: Math.max(1, currentStage - 1),
      action: "step_down",
      reason: "Ачаалал хүндэдсэн эсвэл ирц бага байсан тул дараагийн шатанд илүү зөөлөн давтамжтай болгоно."
    };
  }

  if (completedSessionsRatio >= 0.8 && (feedback === "just_right" || feedback === "too_easy")) {
    const cappedStage = healthCap === "low_impact" ? Math.min(2, currentStage + 1) : currentStage + 1;
    return {
      nextStage: cappedStage,
      action: cappedStage > currentStage ? "advance" : "maintain_capped",
      reason: "Тогтмол хичээллэж, ачааллыг сайн даасан тул дараагийн шат руу ахиулна."
    };
  }

  return {
    nextStage: currentStage,
    action: "maintain",
    reason: "Одоогийн шатандаа дадал, техникээ бататгах нь хамгийн үр дүнтэй."
  };
}
