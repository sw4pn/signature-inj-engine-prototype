/**
 * Converts pixel-based box to normalized values
 */

export function toNormalized(
  box: { x: number; y: number; width: number; height: number },
  container: DOMRect
) {
  return {
    xPercent: box.x / container.width,
    yPercent: box.y / container.height,
    widthPercent: box.width / container.width,
    heightPercent: box.height / container.height,
  };
}

/**
 * Converts normalized values back to pixels
 * Used when screen resizes
 */
export function fromNormalized(
  field: {
    xPercent: number;
    yPercent: number;
    widthPercent: number;
    heightPercent: number;
  },
  container: DOMRect
) {
  return {
    x: field.xPercent * container.width,
    y: field.yPercent * container.height,
    width: field.widthPercent * container.width,
    height: field.heightPercent * container.height,
  };
}
