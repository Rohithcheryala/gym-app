// gymApp/src/components/UtilsData/DatesIso.ts

/* ------------------ Helper date conversion ----------------- */
 export const numberToISO = (num?: number | null): string => {
    if (!num) return "";
    const s = String(num);
    if (s.length !== 8) return "";
    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  };

 export const isoToNumber = (iso: string): number | null => {
    if (!iso) return null;
    const n = Number(iso.replace(/-/g, ""));
    return Number.isNaN(n) ? null : n;
  };

 export const addDaysISO = (iso: string, days: number): string => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
  };

 export const daysBetweenISO = (aIso: string, bIso: string): number | null => {
    if (!aIso || !bIso) return null;
    const a = new Date(aIso + "T00:00:00").getTime();
    const b = new Date(bIso + "T00:00:00").getTime();
    return Math.round((b - a) / (1000 * 60 * 60 * 24));
  };