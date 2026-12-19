"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { photos, type PhotoKey } from "@/lib/images";

/**
 * Consistent photo treatment: cover crop and blur placeholder. Below-the-fold
 * photos settle in with a slow scale-and-fade as they enter the viewport;
 * hero (priority) photos use the CSS entrance in globals.css instead.
 */
export function Photo({
  name,
  sizes,
  className = "",
  priority = false,
  position = "center",
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  position?: string;
}) {
  const p = photos[name];
  const reduce = useReducedMotion();
  const img = (
    <Image
      src={p.src}
      alt={p.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className="object-cover transition-transform duration-[1.2s] ease-out group-hover/photo:scale-[1.03]"
      style={{ objectPosition: position }}
    />
  );
  return (
    <div className={`group/photo relative overflow-hidden rounded-md bg-violet-50 ${priority ? "hero-photo" : ""} ${className}`}>
      {priority || reduce ? (
        img
      ) : (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {img}
        </motion.div>
      )}
    </div>
  );
}
