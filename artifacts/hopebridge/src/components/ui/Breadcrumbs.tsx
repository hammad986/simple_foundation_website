import React from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ items }: { items: { label: string, path?: string }[] }) {
  return (
    <nav className="flex items-center text-sm font-medium text-muted-foreground mb-6" aria-label="Breadcrumb">
      <Link href="/" className="hover:text-primary transition-colors">Home</Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 mx-2 opacity-50" />
          {item.path ? (
            <Link href={item.path} className="hover:text-primary transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground" aria-current="page">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
