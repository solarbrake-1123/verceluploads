import React, { useRef, useEffect } from "react";

export default function ClickOutsideWrapper({
  children,
  onClose,
  isOpen,
  triggerRef, // single ref to ignore
}) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedInsideWrapper = wrapperRef.current?.contains(event.target);
      const clickedInsideIgnored = triggerRef?.current?.contains(event.target);

      if (isOpen && !clickedInsideWrapper && !clickedInsideIgnored) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return <div ref={wrapperRef}>{children}</div>;
}
