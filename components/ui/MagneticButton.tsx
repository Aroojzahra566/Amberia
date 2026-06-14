"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button, type ButtonProps } from "./Button";
import { cn } from "@/lib/utils";

export function MagneticButton({
  children,
  className,
  strength = 0.3,
  ...props
}: ButtonProps & { strength?: number }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <Button ref={ref} className={cn(className)} {...props}>
        {children}
      </Button>
    </motion.div>
  );
}
