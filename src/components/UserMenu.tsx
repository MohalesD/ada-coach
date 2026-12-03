// Avatar dropdown: Settings, Admin (admin/owner only), Log out. Moved out of
// Index so the portfolio track has the same way home and out.

import type { User } from '@supabase/supabase-js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { isAdmin, type UserProfile } from '@/lib/auth-context';

export default function UserMenu({
  user,
  profile,
  onNavigate,
  onSignOut,
}: {
  user: User | null;
  profile: UserProfile | null;
  onNavigate: (path: string) => void;
  onSignOut: () => void;
}) {
  const displayName = profile?.display_name || user?.email || 'You';
  const email = user?.email ?? '';
  const initials = getInitials(profile?.display_name, user?.email);
  const showAdmin = isAdmin(profile);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open user menu"
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-full',
            'border border-[#B8853A]/50 bg-background text-sm font-semibold uppercase text-[#8B6324]',
            'transition-colors hover:border-[#8B6324] hover:bg-[#B8853A]/15',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8853A]/60'
          )}
        >
          {initials}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1.5">
          <p className="truncate text-sm font-semibold text-foreground">{displayName}</p>
          {email && (
            <p className="truncate text-xs text-muted-foreground" title={email}>
              {email}
            </p>
          )}
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onNavigate('/settings')}>Settings</DropdownMenuItem>
        {showAdmin && (
          <DropdownMenuItem onSelect={() => onNavigate('/admin')}>Admin</DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onSignOut} className="text-destructive focus:text-destructive">
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getInitials(name?: string | null, email?: string | null): string {
  const source = (name ?? '').trim() || email || '';
  if (!source) return '?';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return source[0].toUpperCase();
}
