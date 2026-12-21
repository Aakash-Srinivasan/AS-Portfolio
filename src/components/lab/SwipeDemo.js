import React, { useRef, useState } from "react";

const THRESHOLD = 110;
const EXIT_DISTANCE = 520;

const INITIAL_CARDS = [
  { id: 1, title: "Gesture handling", note: "Pan gestures drive position and rotation" },
  { id: 2, title: "Spring back", note: "Short drags return to the origin" },
  { id: 3, title: "Threshold", note: "Past the threshold the card exits" },
  { id: 4, title: "Interruptible", note: "A new gesture can start at any time" },
  { id: 5, title: "Stack depth", note: "Cards behind scale and lift as the top one moves" },
];

export default function SwipeDemo() {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [offset, setOffset] = useState(0);
  const [exiting, setExiting] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [lastAction, setLastAction] = useState("No swipes yet");
  const startX = useRef(0);

  const top = cards[0];

  const dismiss = (direction) => {
    if (!top || exiting) return;
    setLastAction(`${top.title}: swiped ${direction > 0 ? "right" : "left"}`);
    setExiting(direction);
    window.setTimeout(() => {
      setCards((current) => current.slice(1));
      setExiting(0);
      setOffset(0);
    }, 240);
  };

  const onPointerDown = (event) => {
    if (exiting) return;
    startX.current = event.clientX - offset;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!dragging) return;
    setOffset(event.clientX - startX.current);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(offset) > THRESHOLD) {
      dismiss(offset > 0 ? 1 : -1);
    } else {
      setOffset(0);
    }
  };

  const topX = exiting ? exiting * EXIT_DISTANCE : offset;
  const progress = Math.min(Math.abs(topX) / THRESHOLD, 1);

  return (
    <div className="swipe-demo">
      <div className="swipe-demo__stage" aria-label="Card stack">
        {cards.length === 0 && (
          <p className="swipe-demo__empty">All cards swiped.</p>
        )}
        {cards
          .slice(0, 3)
          .map((card, index) => {
            const isTop = index === 0;
            const depth = isTop ? 0 : index - progress * (index === 1 ? 1 : 0);
            const style = isTop
              ? {
                  transform: `translateX(${topX}px) rotate(${topX / 18}deg)`,
                  transition: dragging ? "none" : undefined,
                }
              : {
                  transform: `translateY(${depth * 12}px) scale(${1 - depth * 0.05})`,
                };
            return (
              <article
                key={card.id}
                className={`swipe-card swipe-card--${index}`}
                style={{ ...style, zIndex: 10 - index }}
                onPointerDown={isTop ? onPointerDown : undefined}
                onPointerMove={isTop ? onPointerMove : undefined}
                onPointerUp={isTop ? onPointerUp : undefined}
                onPointerCancel={isTop ? onPointerUp : undefined}
              >
                <h4>{card.title}</h4>
                <p>{card.note}</p>
                {isTop && (
                  <>
                    <span
                      className="swipe-card__tag swipe-card__tag--no"
                      style={{ opacity: topX < 0 ? progress : 0 }}
                      aria-hidden="true"
                    >
                      Skip
                    </span>
                    <span
                      className="swipe-card__tag swipe-card__tag--yes"
                      style={{ opacity: topX > 0 ? progress : 0 }}
                      aria-hidden="true"
                    >
                      Keep
                    </span>
                  </>
                )}
              </article>
            );
          })
          .reverse()}
      </div>

      <div className="demo-controls">
        <div className="demo-controls__group">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => dismiss(-1)}
            disabled={!top}
          >
            <span>Swipe left</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => dismiss(1)}
            disabled={!top}
          >
            <span>Swipe right</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setCards(INITIAL_CARDS);
              setLastAction("No swipes yet");
            }}
          >
            <span>Reset</span>
          </button>
        </div>
        <p className="demo-status" role="status" aria-live="polite">
          {lastAction}
        </p>
      </div>
    </div>
  );
}
