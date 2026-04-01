/**
 * Formata data de tweet de forma compacta (ex: "5m", "3h", "23 jan")
 */
export function formatTweetDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - dateObj.getTime();

  // Menos de 1 minuto
  if (diff < 60000) return "agora";

  // Menos de 1 hora: minutos
  if (diff < 3600000) {
    const mins = Math.floor(diff / 60000);
    return `${mins}m`;
  }

  // Menos de 24 horas: horas
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours}h`;
  }

  // Menos de 1 ano: dia + mês
  const diffDays = diff / 86400000;
  if (diffDays < 365) {
    return dateObj.toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "short",
    });
  }

  // Mais de 1 ano: data completa
  return dateObj.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Combina classes CSS condicionalmente
 */
export function cn(
  ...classes: (string | undefined | null | false)[]
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formata número de forma compacta (ex: 1200 → "1,2K")
 */
export function formatCount(count: number): string {
  if (count < 1000) return count.toString();
  if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
  return `${(count / 1000000).toFixed(1)}M`;
}
