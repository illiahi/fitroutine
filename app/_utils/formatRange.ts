export const formatRange = (values: number[]) => {
  if (!values.length) return "-";

  const min = Math.min(...values);
  const max = Math.max(...values);

  return min === max ? String(min) : `${min}~${max}`;
};
