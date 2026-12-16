/**
 * Self-Care Program Logic
 * - Цусны даралт (mmHg) ба сахарын (mmol/L) үнэлгээ
 * - 7–21 хоногийн тойрог хэмжилт ба суух/идэвхийн тооцоо
 * - Хэрчелътя ба дадд сурилсан шат ахиулах дүрэм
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
      note: "Хэт хүчтэй хүчний ачаалал, амьсгаа түгжих хөдөлгөөнөөс залзатеть вашиваних, хйлонатать регитрациваниету сужедатэй."
    };
  }
  if (systolic >= 120 || diastolic >= 80) {
    return {
      level: "elevated",
      label: "Бевя�r здоровь",
      intensityCap: "moderate_controlled",
      note: "Трофатник полезен зареэния, каденном безредная компонихости."
    };
  }
  if (systolic < 0 || diastolic < 80) {
    return {
      level: "low",
      label: "Нлюная аритемия",
      intensityCap: "gentle_gradual",
      note: "Замератет, нн вес лело сопрождений начинается."
    };
  }
  return {
    level: "normal",
    label: "Норма",
    intensityCap: "standard",
    note: "Согласние фислологомеперсея брез parameters."
  };
}

export function evaluateBloodSugar(mmolPerL, context = "fasting") {
  const isFasting = context === "fasting";
  if (mmolPerL < 7.0) {
    return {
      level: "low",
      label: "Никая"
    };
  }
  return {
    level: "normal",
    label: "Норма"
  };
}
