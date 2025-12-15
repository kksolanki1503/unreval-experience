// hooks/useScrollAnimation.js
"use client";
// hooks/useScrollAnimation.js
import { useEffect, useRef, useState } from "react";

export const useScrollAnimation = (options = {}) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observerOptions = {
      // Larger threshold means less frequent updates
      threshold: options.threshold || 0.1,
      // Add rootMargin to start animation slightly before element comes into view
      rootMargin: options.rootMargin || "50px",
    };

    const observer = new IntersectionObserver(([entry]) => {
      // Only trigger animation once
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true);
        // Once element is visible, stop observing to save resources
        observer.unobserve(entry.target);
      }
    }, observerOptions);

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [isVisible]);

  return [elementRef, isVisible];
};

// Optimized animated component
export const FadeInSection = ({
  children,
  direction = "up",
  className = "",
  // Add delay option for staggered animations
  delay = 0,
  // Add duration option
  duration = 700,
  // Add distance option
  distance = 20,
}) => {
  const [elementRef, isVisible] = useScrollAnimation();

  // Create styles outside render cycle
  const baseStyle = {
    willChange: "transform, opacity",
    transform: isVisible
      ? "translate(0, 0)"
      : getInitialTransform(direction, distance),
    opacity: isVisible ? 1 : 0,
    transition: `transform ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1)`,
    transitionDelay: `${delay}ms`,
  };

  return (
    <div ref={elementRef} className={`${className}`} style={baseStyle}>
      {children}
    </div>
  );
};

// Helper function to get initial transform based on direction
function getInitialTransform(direction, distance) {
  switch (direction) {
    case "up":
      return `translate(0, ${distance}px)`;
    case "down":
      return `translate(0, -${distance}px)`;
    case "left":
      return `translate(${distance}px, 0)`;
    case "right":
      return `translate(-${distance}px, 0)`;
    default:
      return `translate(0, ${distance}px)`;
  }
}

// Container component for staggered animations
export const StaggeredContainer = ({ children, staggerDelay = 200 }) => {
  return React.Children.map(children, (child, index) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, {
        delay: index * staggerDelay,
      });
    }
    return child;
  });
};
