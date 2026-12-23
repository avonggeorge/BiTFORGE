export const lessons = [
  { title: "Double the radius", prompt: "A circular telescope aperture grows from radius 2 to radius 4. How many times larger is its area?", base: 2, target: 4, choices: [2, 4, 8], answer: 4, hint: "The area of a circle is πr². Compare 4² with 2², not just 4 with 2.", explanation: "16π divided by 4π equals 4. Doubling radius quadruples area." },
  { title: "Triple the radius", prompt: "An aperture grows from radius 2 to radius 6. What is the new area relative to the original?", base: 2, target: 6, choices: [3, 6, 9], answer: 9, hint: "Try radius 2 and radius 6 in the model. Divide the new area by the original.", explanation: "36π divided by 4π equals 9. Tripling radius makes area nine times larger." },
  { title: "Engineer a target", prompt: "An aperture of radius 3 needs four times its original area. Which new radius achieves that?", base: 3, target: 6, choices: [6, 9, 12], answer: 6, hint: "To multiply area by four, multiply radius by the square root of four.", explanation: "Radius 6 gives area 36π, which is four times the original 9π." },
] as const;
export type Lesson = (typeof lessons)[number];
export type Response = "unanswered" | "retry" | "correct";
export function areaUnits(radius: number) { return radius * radius; }
export function areaRatio(radius: number, base: number) { return areaUnits(radius) / areaUnits(base); }
export function response(lesson: Lesson, choice: number | null): Response {
  return choice === null ? "unanswered" : choice === lesson.answer ? "correct" : "retry";
}
export function advance(index: number, result: Response) {
  if (result !== "correct") return index;
  return Math.min(index + 1, lessons.length);
}
