export default function narratorColor(grade: string): string | null {
  if (grade.includes("مقبول")) return "#bef264";
  if (grade.includes("صدوق")) return "#a3e635";
  if (grade.includes("كذاب")) return "#b91c1c";
  if (grade.includes("ضعيف")) return "#facc15";
  if (grade.includes("متروك")) return "#f87171";
  if (grade.includes("متهم")) return "#f87171";
  if (grade.includes("حافظ")) return "#4ade80";
  if (grade.includes("ثقة")) return "#4ade80";
  return null;
}
