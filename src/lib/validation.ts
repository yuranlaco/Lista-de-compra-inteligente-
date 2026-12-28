export function requiredText(value: string, maxLength = 160): string {
  const normalized = value.trim();
  if (!normalized) throw new Error("Este campo é obrigatório.");
  if (normalized.length > maxLength) throw new Error("O texto ultrapassa o limite permitido.");
  return normalized;
}

export function positiveNumber(value: number, field = "Quantidade"): number {
  if (!Number.isFinite(value) || value <= 0) throw new Error(field + " deve ser maior que zero.");
  return value;
}

export function nonNegativeNumber(value: number, field = "Preço"): number {
  if (!Number.isFinite(value) || value < 0) throw new Error(field + " não pode ser negativo.");
  return value;
}
