/*
  SHAPES: every loading drawing is made of the same six strokes.

  The ⁑ mark is two asterisks with three strokes each. The loading
  screens move those six strokes around until they form something else:
  a house, a project card, a smile.

  Each stroke is [x1, y1, x2, y2]: start and end point on a 100 × 100
  canvas, (0, 0) being the top left. Always write exactly six. The LAST
  one is drawn in red (except in `mark`), so save it for the detail.
*/
const shapes = {
  // ⁑
  mark: [
    [50, 11, 50, 39],
    [37.9, 18, 62.1, 32],
    [37.9, 32, 62.1, 18],
    [50, 61, 50, 89],
    [37.9, 68, 62.1, 82],
    [37.9, 82, 62.1, 68],
  ],
  // A house; the door is red.
  home: [
    [50, 16, 86, 48],
    [14, 48, 50, 16],
    [24, 52, 24, 86],
    [76, 52, 76, 86],
    [24, 86, 76, 86],
    [50, 66, 50, 86],
  ],
  // A project card: cover, title, and the year in red.
  projects: [
    [14, 14, 86, 14],
    [14, 14, 14, 64],
    [86, 14, 86, 64],
    [14, 64, 86, 64],
    [14, 84, 56, 84],
    [74, 84, 86, 84],
  ],
  // A laptop with a red line on its screen.
  caseStudy: [
    [22, 20, 78, 20],
    [22, 20, 22, 64],
    [78, 20, 78, 64],
    [22, 64, 78, 64],
    [8, 82, 92, 82],
    [38, 42, 62, 42],
  ],
  // A face: two eyes, a nose, a smile.
  about: [
    [28, 22, 28, 36],
    [72, 22, 72, 36],
    [50, 34, 50, 52],
    [20, 62, 34, 78],
    [66, 78, 80, 62],
    [34, 78, 66, 78],
  ],
  // A picture in a frame, with a mountain.
  archive: [
    [12, 18, 88, 18],
    [12, 18, 12, 82],
    [88, 18, 88, 82],
    [12, 82, 88, 82],
    [28, 66, 46, 40],
    [46, 40, 72, 66],
  ],
  // A page of text.
  legal: [
    [18, 14, 82, 14],
    [18, 29, 70, 29],
    [18, 44, 82, 44],
    [18, 59, 76, 59],
    [18, 74, 82, 74],
    [18, 89, 42, 89],
  ],
  // The mark fell apart: strokes in a heap on the floor.
  lost: [
    [10, 86, 38, 86],
    [30, 76, 56, 84],
    [48, 86, 76, 86],
    [62, 78, 88, 68],
    [40, 70, 66, 64],
    [80, 60, 86, 86],
  ],
};

export default shapes;
