import { useState } from "react";
import sourcePage from "../artwork/local-answer.svg?raw";

const drawing = { __html: sourcePage };

export function LocalAnswerStudy() {
  const [location, setLocation] = useState(false);
  return (
    <figure className="pdf-answer-example" data-question={location ? "location" : "date"}>
      <div
        className="pdf-chapter-study pdf-answer-study"
        aria-hidden="true"
        dangerouslySetInnerHTML={drawing}
      />
      <figcaption>
        <span aria-live="polite">
          {location ? "Where? North inlet · p. 1" : "When? 18 May · p. 1"}
        </span>
        <button type="button" onClick={() => setLocation(!location)}>
          {location ? "Ask about the date" : "Ask about the location"}
        </button>
      </figcaption>
    </figure>
  );
}
