const MAP = {
  expertise: 'EXPERTISE',
  expertises: 'EXPERTISE',
  methodology: 'METHODOLOGY',
  methodologies: 'METHODOLOGY',
  vertical: 'VERTICAL',
  verticals: 'VERTICAL',
};

export const ROUTE_SEGMENTS = {
  EXPERTISE: 'expertise',
  METHODOLOGY: 'methodology',
  VERTICAL: 'vertical',
};

export function toPageType(value) {
  return (
    MAP[
      String(value ?? '')
        .trim()
        .toLowerCase()
    ] ?? null
  );
}

export function toRouteSegment(type) {
  return ROUTE_SEGMENTS[type] ?? String(type ?? '').toLowerCase();
}
