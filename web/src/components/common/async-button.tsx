"use client";

import React, { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Icons } from "../icons";

interface AsyncButtonProps extends React.ComponentProps<typeof Button> {
  action?: () => Promise<any>;
  hideIcon?: boolean;
  infinite?: boolean;
}

export function AsyncButton({
  children,
  action,
  className,
  disabled,
  hideIcon = false,
  infinite = false,
  onClick,
  ...props
}: AsyncButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // We store the elements we disabled so we can re-enable only them
  const disabledElementsRef = useRef<HTMLElement[]>([]);

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      // If there is an external onClick handler, call it.
      if (onClick) {
        onClick(e);
      }

      // If no async action is provided, behave like a normal button
      if (!action && !infinite) {
        return;
      }

      // Prevent default form submission if it's a submit button,
      // because we are handling the async action here.
      if (props.type === "submit" && action) {
        e.preventDefault();
      }

      setIsLoading(true);

      // Find parent form
      const form = buttonRef.current?.closest("form");
      if (form) {
        // Find all interactive elements that are NOT currently disabled
        // matching the AngularJS logic: button, input, a, span (if used as control?), textarea
        // We include a and span as requested by the reference code.
        const interactiveElements = form.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a:not([disabled]), span:not([disabled])"
        );

        // Convert NodeList to Array
        const elementsToDisable = Array.from(interactiveElements);

        // Disable them
        elementsToDisable.forEach((el) => {
          el.setAttribute("disabled", "true");
          // Add tailwind classes to ensure they look and act disabled
          el.classList.add(
            "pointer-events-none",
            "opacity-50",
            "disabled-locked"
          );
        });

        disabledElementsRef.current = elementsToDisable;
      }

      if (action) {
        try {
          await action();
        } catch (error) {
          console.error("AsyncButton action failed:", error);
          // Re-throw if you want error boundaries to catch it,
          // but usually we just handle UI state here.
        } finally {
          if (!infinite) {
            // Release lock
            setIsLoading(false);

            if (disabledElementsRef.current.length > 0) {
              disabledElementsRef.current.forEach((el) => {
                el.removeAttribute("disabled");
                el.classList.remove(
                  "pointer-events-none",
                  "opacity-50",
                  "disabled-locked"
                );
              });
              disabledElementsRef.current = [];
            }
          }
        }
      } else if (infinite) {
        // If no action but infinite is true, we just stay loading forever until unmount
        // This is useful for buttons that trigger navigation or reloads where we just want to show
        // loading state immediately.
      }
    },
    [action, onClick, props.type, infinite]
  );

  return (
    <Button
      ref={buttonRef}
      disabled={isLoading || disabled}
      onClick={handleClick}
      className={cn("relative", className)}
      {...props}
    >
      {children}
      {isLoading && !hideIcon && (
        <span className="ml-2">
          <Icons.Loader className="size-6" />
        </span>
      )}
    </Button>
  );
}
