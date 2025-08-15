import { ReactNode } from "react";

interface GameLayoutProps {
  children: ReactNode;
  className?: string;
}

export const GameLayout = ({ children, className = "" }: GameLayoutProps) => {
  return (
    <div className={`min-h-screen game-background ${className}`}>
      <div className="container mx-auto px-6 py-8">
        {children}
      </div>
    </div>
  );
};