"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import React from "react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedSection({ children, className }: AnimatedSectionProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={cn(
        "transition-opacity duration-1000 ease-in-out",
        inView ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          const childElement = child as React.ReactElement<any>;
          const grandChildren = childElement.props.children;

          if (grandChildren && grandChildren.props && grandChildren.props.className && grandChildren.props.className.includes('grid')) {
            const gridChildren = grandChildren.props.children;
            return React.cloneElement(child, {}, 
                React.cloneElement(grandChildren, {}, 
                    React.Children.map(gridChildren, (gridChild, i) => {
                        if(React.isValidElement(gridChild)) {
                           return React.cloneElement(gridChild, {
                                className: cn(
                                    gridChild.props.className,
                                    inView ? "fade-in-up" : ""
                                ),
                                style: {
                                    ...gridChild.props.style,
                                    animationDelay: `${i * 0.1}s`,
                                },
                            });
                        }
                        return gridChild;
                    })
                )
            );
          }

          return React.cloneElement(child, {
            className: cn(
                child.props.className, 
                inView ? "fade-in-up" : ""
            ),
            style: {
              ...child.props.style,
              animationDelay: `${index * 0.1}s`,
            },
          });
        }
        return child;
      })}
    </div>
  );
}
