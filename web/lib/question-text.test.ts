import { test } from "node:test";
import { strict as assert } from "node:assert";
import { questionDisplayText, questionTextWithoutChoices, questionTextWithoutNumber } from "./question-text";

const choices = ["24", "25", "26", "23"].map((text, i) => ({ position: i + 1, text }));
test("removes matching printed choices across lines", () => {
  assert.equal(questionTextWithoutChoices("Find the number?\nA. 24 B. 25\nC. 26 D. 23\n", choices), "Find the number?");
});
test("preserves question text and unmatched choices", () => {
  assert.equal(questionTextWithoutChoices("Find B.\nA. 24 B. 25 C. 26 D. 99", choices), "Find B.\nA. 24 B. 25 C. 26 D. 99");
  assert.equal(questionTextWithoutChoices("What is A. and B.?", choices), "What is A. and B.?");
});
test("supports image choices whose printed markers have no text", () => {
  assert.equal(questionTextWithoutChoices("Which shape?\nA.  B.  C.  D.", choices.map(c => ({ ...c, text: null }))), "Which shape?");
});
test("removes a leading number that repeats the question number", () => {
  assert.equal(questionTextWithoutNumber("2. 23 children form a column.", 2), "23 children form a column.");
  assert.equal(questionTextWithoutNumber("  12) What is 3 + 4?", 12), "What is 3 + 4?");
});
test("keeps numbers that are part of the question", () => {
  assert.equal(questionTextWithoutNumber("23 children form a column.", 2), "23 children form a column.");
  assert.equal(questionTextWithoutNumber("2.5 kg of rice", 2), "2.5 kg of rice");
  assert.equal(questionTextWithoutNumber("3. Find x.", 2), "3. Find x.");
  assert.equal(questionTextWithoutNumber("12. Find x.", 2), "12. Find x.");
});
test("display text strips both the number and matching choices", () => {
  assert.equal(questionDisplayText({ number: 4, type: "MCQ", contentText: "4. Find the number?\nA. 24 B. 25 C. 26 D. 23", options: choices }), "Find the number?");
});
