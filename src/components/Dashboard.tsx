import React from 'react';
import { cn } from '../utils/cn';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';

export interface DashboardTile {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  status?: 'active' | 'inactive' | 'error' | 'loading';
  badge?: string | number;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
}

export interface DashboardProps {
  className?: string;
  title?: string;
  description?: string;
  tiles: DashboardTile[];
  loading?: boolean;
  onTileClick?: (tile: DashboardTile) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  className,
  title = 'Dashboard',
  description,
  tiles,
  loading = false,
  onTileClick,
}) => {
  const handleTileClick = (tile: DashboardTile) => {
    if (tile.disabled || tile.status === 'loading') return;
    
    if (tile.onClick) {
      tile.onClick();
    } else if (onTileClick) {
      onTileClick(tile);
    } else if (tile.href) {
      window.location.href = tile.href;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'text-success-600';
      case 'inactive':
        return 'text-secondary-500';
      case 'error':
        return 'text-error-600';
      case 'loading':
        return 'text-warning-600';
      default:
        return 'text-secondary-500';
    }
  };

  const getStatusBadgeVariant = (status?: string) => {
    switch (status) {
      case 'active':
        return 'success' as const;
      case 'inactive':
        return 'secondary' as const;
      case 'error':
        return 'error' as const;
      case 'loading':
        return 'warning' as const;
      default:
        return 'secondary' as const;
    }
  };

  if (loading) {
    return (
      <div className={cn('space-y-6', className)}>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-secondary-900">{title}</h1>
          {description && (
            <p className="text-secondary-600">{description}</p>
          )}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Card key={index} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
                <div className="h-3 bg-secondary-200 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-secondary-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-secondary-900">{title}</h1>
        {description && (
          <p className="text-secondary-600">{description}</p>
        )}
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tiles.map((tile) => (
          <Card
            key={tile.id}
            className={cn(
              'cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-105',
              tile.disabled && 'opacity-50 cursor-not-allowed',
              tile.status === 'error' && 'border-error-200 bg-error-50',
              tile.status === 'loading' && 'animate-pulse'
            )}
            onClick={() => handleTileClick(tile)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {tile.icon && (
                    <div className={cn('flex-shrink-0', getStatusColor(tile.status))}>
                      {tile.icon}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base font-medium text-secondary-900 truncate">
                      {tile.title}
                    </CardTitle>
                    {tile.description && (
                      <CardDescription className="text-sm text-secondary-600 mt-1">
                        {tile.description}
                      </CardDescription>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {tile.status && (
                    <Badge variant={getStatusBadgeVariant(tile.status)} className="text-xs">
                      {tile.status}
                    </Badge>
                  )}
                  {tile.badge && (
                    <Badge variant="outline" className="text-xs">
                      {tile.badge}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                disabled={tile.disabled || tile.status === 'loading'}
              >
                {tile.status === 'loading' ? 'Loading...' : 'Open'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { Dashboard };
