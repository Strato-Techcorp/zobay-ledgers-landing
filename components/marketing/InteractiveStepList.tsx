"use client";

import React, { useState, useEffect } from "react";

export interface StepItem {
  num: string;
  title: string;
  desc: string;
  img: string;
  c?: string; // "a" | "b" | "c" | "d" | "e"
  n: string;
  cap: string;
}

interface InteractiveStepListProps {
  steps: StepItem[];
  defaultIndex?: number;
  className?: string;
  minHeight?: string;
}

export default function InteractiveStepList({
  steps,
  defaultIndex = 0,
  className = "",
  minHeight = "340px",
}: InteractiveStepListProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const activeStep = steps[activeIndex] || steps[0];

  // Auto-rotate every 4 seconds, restart timer upon click
  useEffect(() => {
    if (!steps || steps.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeIndex, steps]);

  return (
    <div className={`ls ${className}`}>
      <div>
        {steps.map((step, idx) => (
          <div
            key={step.num + step.title}
            className={`lr ${activeIndex === idx ? "on" : ""}`}
            onClick={() => setActiveIndex(idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(idx);
              }
            }}
            style={{ cursor: "pointer", transition: "all 0.25s ease" }}
          >
            <span>{step.num}</span>
            <div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{ minHeight, transition: "all 0.3s ease" }}
        className={`ph ${activeStep.c || "a"}`}
      >
        <img
          key={activeStep.img}
          src={activeStep.img}
          alt={activeStep.title}
          style={{ transition: "opacity 0.25s ease" }}
        />
        <div className="img-overlay" />
        <div className="stat">
          <span>{activeStep.n}</span>
          <small>{activeStep.cap}</small>
        </div>
      </div>
    </div>
  );
}
