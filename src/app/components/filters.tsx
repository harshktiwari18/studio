"use client";

import { useState } from 'react';
import { brands, styles } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

export interface FilterState {
  brands: string[];
  styles: string[];
  priceRange: [number, number];
  sortBy: string;
}

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export function Filters({ onFilterChange }: FiltersProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState('price-asc');

  const handleFilterUpdate = (updatedFilters: Partial<FilterState>) => {
    const newFilters = {
      brands: selectedBrands,
      styles: selectedStyles,
      priceRange,
      sortBy,
      ...updatedFilters,
    };
    onFilterChange(newFilters);
  };
  
  const handleBrandChange = (brand: string) => {
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter(b => b !== brand)
      : [...selectedBrands, brand];
    setSelectedBrands(newBrands);
    handleFilterUpdate({ brands: newBrands });
  };

  const handleStyleChange = (style: string) => {
    const newStyles = selectedStyles.includes(style)
      ? selectedStyles.filter(s => s !== style)
      : [...selectedStyles, style];
    setSelectedStyles(newStyles);
    handleFilterUpdate({ styles: newStyles });
  };
  
  const handlePriceChange = (value: [number, number]) => {
    setPriceRange(value);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    handleFilterUpdate({ sortBy: value });
  };
  
  const handleReset = () => {
    setSelectedBrands([]);
    setSelectedStyles([]);
    setPriceRange([0, 200]);
    setSortBy('price-asc');
    onFilterChange({
      brands: [],
      styles: [],
      priceRange: [0, 200],
      sortBy: 'price-asc',
    });
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Filters</CardTitle>
        <Button variant="ghost" size="sm" onClick={handleReset}>Reset</Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="text-base font-semibold">Sort By</Label>
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="name-asc">Name: A to Z</SelectItem>
              <SelectItem value="name-desc">Name: Z to A</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label className="text-base font-semibold">Brand</Label>
          <div className="space-y-2 mt-2">
            {brands.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={() => handleBrandChange(brand)}
                />
                <Label htmlFor={`brand-${brand}`} className="font-normal">{brand}</Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="text-base font-semibold">Style</Label>
          <div className="space-y-2 mt-2">
            {styles.map(style => (
              <div key={style} className="flex items-center space-x-2">
                <Checkbox
                  id={`style-${style}`}
                  checked={selectedStyles.includes(style)}
                  onCheckedChange={() => handleStyleChange(style)}
                />
                <Label htmlFor={`style-${style}`} className="font-normal">{style}</Label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="text-base font-semibold">Price Range</Label>
          <div className="mt-4">
             <Slider
                value={priceRange}
                onValueChange={handlePriceChange}
                onValueCommit={(value) => handleFilterUpdate({ priceRange: value as [number, number] })}
                max={200}
                step={10}
              />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
