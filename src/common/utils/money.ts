/** Convert integer santim to a display string. Keep storage/API values as integers. */
export function formatSantimToETB(amountSantim: number): string {
  if (!Number.isSafeInteger(amountSantim) || amountSantim < 0) {
    throw new Error('amountSantim must be a non-negative safe integer');
  }
  return `ETB ${(amountSantim / 100).toFixed(2)}`;
}