import React from 'react';
import type { ImageUrl } from '../types';

interface ImageGridProps {
  images: ImageUrl[];
  selectedIndex?: number | null;
  onSelect?: (index: number) => void;
  isSelectable?: boolean;
}

export const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  selectedIndex,
  // FIX: The default function for onSelect now accepts an argument to prevent a runtime error when called without a prop.
  onSelect = (_) => {},
  isSelectable = true,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((src, index) => {
        const isSelected = index === selectedIndex;
        const baseClasses = "aspect-[4/3] w-full rounded-lg object-cover transition-all duration-300 ease-in-out border-2";
        const selectableClasses = isSelectable ? "cursor-pointer hover:scale-105" : "";
        
        const unselectedClasses = "border-[#e040fb] hover:shadow-[0_0_15px_rgba(224,64,251,0.6)]";
        const selectedClasses = "border-[#00f2fe] scale-105 shadow-[0_0_20px_rgba(0,242,254,0.8)]";
        
        const finalClasses = `${baseClasses} ${selectableClasses} ${isSelected ? selectedClasses : unselectedClasses}`;

        return (
          <div key={index} className="relative group" onClick={() => isSelectable && onSelect(index)}>
            <img
              src={src}
              alt={`Generated Concept ${index + 1}`}
              className={finalClasses}
            />
          </div>
        );
      })}
    </div>
  );
};
