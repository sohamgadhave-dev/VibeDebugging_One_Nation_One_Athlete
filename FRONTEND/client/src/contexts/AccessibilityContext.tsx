import { createContext, useContext, useEffect, useState } from "react";

type FontSize = "small" | "normal" | "large" | "xl";

interface AccessibilityContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  cycleFontSize: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>("normal");

  const fontSizes: FontSize[] = ["small", "normal", "large", "xl"];

  useEffect(() => {
    const savedFontSize = localStorage.getItem("fontSize") as FontSize;
    if (savedFontSize && fontSizes.includes(savedFontSize)) {
      setFontSize(savedFontSize);
    }
  }, []);

  useEffect(() => {
    const mainContent = document.getElementById("main-content");
    if (mainContent) {
      // Remove all font size classes
      fontSizes.forEach(size => {
        mainContent.classList.remove(`font-size-${size}`);
      });
      
      // Apply current font size
      mainContent.classList.add(`font-size-${fontSize}`);
    }
    
    localStorage.setItem("fontSize", fontSize);
  }, [fontSize]);

  const cycleFontSize = () => {
    const currentIndex = fontSizes.indexOf(fontSize);
    const nextIndex = (currentIndex + 1) % fontSizes.length;
    setFontSize(fontSizes[nextIndex]);
  };

  return (
    <AccessibilityContext.Provider value={{ fontSize, setFontSize, cycleFontSize }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
};
