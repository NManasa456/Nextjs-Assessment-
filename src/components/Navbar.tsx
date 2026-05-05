'use client';

import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import HexagonIcon from '@mui/icons-material/Hexagon';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    signOut({ redirect: false });
    logout();
    router.push('/login');
  };

  // Don't show navbar on login page
  if (pathname === '/login') return null;

  return (
    <AppBar position="sticky" sx={{ top: 0, zIndex: 1100 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <HexagonIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'primary.main' }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            href="/"
            sx={{
              mr: 4,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 800,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
              background: 'linear-gradient(to right, #a78bfa, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ANTI-GRAVITY
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', gap: 2 }}>
            {session && (
              <>
                <Button
                  component={Link}
                  href="/"
                  startIcon={<DashboardIcon />}
                  sx={{
                    my: 2,
                    color: pathname === '/' ? 'white' : 'text.secondary',
                    display: 'flex',
                    background: pathname === '/' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    '&:hover': { background: 'rgba(139, 92, 246, 0.25)' }
                  }}
                >
                  Dashboard
                </Button>
                <Button
                  component={Link}
                  href="/users"
                  startIcon={<PeopleIcon />}
                  sx={{
                    my: 2,
                    color: pathname.startsWith('/users') ? 'white' : 'text.secondary',
                    display: 'flex',
                    background: pathname.startsWith('/users') ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    '&:hover': { background: 'rgba(139, 92, 246, 0.25)' }
                  }}
                >
                  Users
                </Button>
                <Button
                  component={Link}
                  href="/products"
                  startIcon={<InventoryIcon />}
                  sx={{
                    my: 2,
                    color: pathname.startsWith('/products') ? 'white' : 'text.secondary',
                    display: 'flex',
                    background: pathname.startsWith('/products') ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    '&:hover': { background: 'rgba(139, 92, 246, 0.25)' }
                  }}
                >
                  Products
                </Button>
              </>
            )}
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            {session && (
              <Button 
                variant="outlined" 
                color="secondary" 
                onClick={handleLogout}
                endIcon={<LogoutIcon />}
                sx={{ 
                  borderRadius: '20px',
                  borderColor: 'rgba(236, 72, 153, 0.5)',
                  '&:hover': { borderColor: '#ec4899', background: 'rgba(236, 72, 153, 0.1)' }
                }}
              >
                Logout
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
