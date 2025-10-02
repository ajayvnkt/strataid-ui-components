import React from 'react';
import { cn } from '../utils/cn';
import { Button } from './Button';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

export interface HeaderProps {
  className?: string;
  logo?: React.ReactNode;
  title?: string;
  user?: {
    name: string;
    email: string;
    avatar?: string;
    role?: string;
  };
  environment?: string;
  onEnvironmentChange?: (env: string) => void;
  onUserMenuClick?: () => void;
  onLogout?: () => void;
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  className,
  logo,
  title = 'StrataID',
  user,
  environment = 'Development',
  onEnvironmentChange,
  onUserMenuClick,
  onLogout,
  children,
}) => {
  return (
    <header className={cn('sticky top-0 z-50 w-full border-b border-secondary-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60', className)}>
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Left side - Logo and Title */}
        <div className="flex items-center space-x-4">
          {logo && <div className="flex items-center">{logo}</div>}
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-semibold text-secondary-900">{title}</h1>
            {environment && (
              <Badge variant="outline" className="text-xs">
                {environment}
              </Badge>
            )}
          </div>
        </div>

        {/* Center - Navigation or children */}
        {children && (
          <div className="flex-1 flex justify-center">
            {children}
          </div>
        )}

        {/* Right side - User menu */}
        <div className="flex items-center space-x-4">
          {user && (
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-secondary-900">{user.name}</p>
                <p className="text-xs text-secondary-500">{user.role}</p>
              </div>
              <button
                onClick={onUserMenuClick}
                className="flex items-center space-x-2 rounded-md p-2 hover:bg-secondary-100 transition-colors"
              >
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  size="sm"
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export { Header };
