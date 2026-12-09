import type { Ingredient } from '../types/recipe';

export interface ScaledIngredient extends Ingredient {
  scaledGrams?: number;
  scaledGramsMin?: number;
  scaledGramsMax?: number;
  displayAmount: string;
}

/**
 * Formats a gram or unit quantity cleanly for kitchen readability.
 */
export function formatMeasure(value: number): string {
  if (!Number.isFinite(value) || value <= 0) {
    return '0';
  }
  if (value >= 10) {
    return String(Math.round(value));
  }
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/**
 * Computes unit-safe scaled quantities:
 * grams scale by (servings / baseServings) * handFactor.
 */
export function scaleIngredient(
  ingredient: Ingredient,
  servings: number,
  baseServings: number,
  handFactor: number
): ScaledIngredient {
  const safeBase = baseServings > 0 ? baseServings : 4;
  const safeServings = servings > 0 ? servings : safeBase;
  const safeHand = handFactor > 0 ? handFactor : 1;
  const multiplier = (safeServings / safeBase) * safeHand;

  const unit = ingredient.unit ?? 'g';

  const scaledGrams =
    typeof ingredient.grams === 'number' ? ingredient.grams * multiplier : undefined;
  const scaledGramsMin =
    typeof ingredient.gramsMin === 'number' ? ingredient.gramsMin * multiplier : undefined;
  const scaledGramsMax =
    typeof ingredient.gramsMax === 'number' ? ingredient.gramsMax * multiplier : undefined;

  let displayAmount = '';
  if (typeof scaledGramsMin === 'number' && typeof scaledGramsMax === 'number') {
    const minStr = formatMeasure(scaledGramsMin);
    const maxStr = formatMeasure(scaledGramsMax);
    displayAmount = minStr === maxStr ? `${minStr} ${unit}` : `${minStr}–${maxStr} ${unit}`;
  } else if (typeof scaledGrams === 'number') {
    displayAmount = `${formatMeasure(scaledGrams)} ${unit}`;
  } else if (ingredient.unit) {
    displayAmount = ingredient.unit;
  } else {
    displayAmount = 'To taste';
  }

  return {
    ...ingredient,
    scaledGrams,
    scaledGramsMin,
    scaledGramsMax,
    displayAmount,
  };
}
