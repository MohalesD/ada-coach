// Right-side app navigation for signed-in pages outside the chat home:
// a way home, the credit balance, and the avatar menu (Settings, Admin,
// Log out). One job: make sure no page is a dead end.

import { Home } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CreditsBadge from '@/components/CreditsBadge';
import UserMenu from '@/components/UserMenu';
import { useAuth } from '@/lib/auth-context';
import type { CreditsState } from '@/hooks/use-credits';

export default function AppNav({ credits }: { credits: CreditsState }) {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="flex shrink-0 items-center gap-2">
      <Link
        to="/"
        aria-label="Home"
        title="Home"
        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
      >
        <Home size={17} aria-hidden />
      </Link>
      <CreditsBadge state={credits} />
      <UserMenu
        user={user}
        profile={profile}
        onNavigate={navigate}
        onSignOut={() => void signOut()}
      />
    </div>
  );
}
