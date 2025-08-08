import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-9 h-9 rounded-lg transition-all duration-300 
        hover:bg-muted border border-border"
      data-testid="theme-toggle"
    >
      {theme === 'light' ? (
        <Moon className="w-4 h-4 text-muted-foreground" />
      ) : (
        <Sun className="w-4 h-4 text-[#f5c518]" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};