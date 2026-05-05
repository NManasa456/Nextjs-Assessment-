'use client';

import { Typography, Container, Box, Paper, Grid, Avatar } from '@mui/material';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
        
        {/* Profile / Welcome Header */}
        <Paper 
          elevation={4} 
          sx={{ 
            p: 4, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 3, 
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(15, 23, 42, 0.4))',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Decorative blur */}
          <Box sx={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, rgba(0,0,0,0) 70%)',
            borderRadius: '50%',
            zIndex: 0
          }} />

          <Avatar 
            src={session?.user?.image || undefined} 
            sx={{ width: 80, height: 80, border: '2px solid rgba(139, 92, 246, 0.5)', zIndex: 1 }}
          />
          <Box sx={{ zIndex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              {session?.user?.name || 'Admin User'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'primary.light', fontWeight: 600, mb: 1 }}>
              @{session?.user?.name?.split(' ')[0].toLowerCase() || 'admin'}
            </Typography>
            <Typography variant="h4" sx={{ mt: 2, fontWeight: 700 }}>
              Welcome back, {session?.user?.name?.split(' ')[0] || 'Admin'} 👋
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Here's a quick overview of your admin panel.
            </Typography>
          </Box>
        </Paper>

        {/* Modules Grid */}
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper 
              component={Link} 
              href="/users" 
              elevation={3} 
              sx={{ 
                p: 4, 
                display: 'flex', 
                flexDirection: 'column', 
                height: '100%',
                textDecoration: 'none', 
                color: 'inherit',
                transition: '0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
                  borderColor: 'rgba(139, 92, 246, 0.3)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2, background: 'rgba(139, 92, 246, 0.15)' }}>
                  <PeopleIcon sx={{ fontSize: 32, color: 'primary.light' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Users</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary" sx={{ flexGrow: 1 }}>
                Browse, search and view user details.
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper 
              component={Link} 
              href="/products" 
              elevation={3} 
              sx={{ 
                p: 4, 
                display: 'flex', 
                flexDirection: 'column', 
                height: '100%',
                textDecoration: 'none', 
                color: 'inherit',
                transition: '0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
                  borderColor: 'rgba(236, 72, 153, 0.3)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2, background: 'rgba(236, 72, 153, 0.15)' }}>
                  <InventoryIcon sx={{ fontSize: 32, color: 'secondary.light' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Products</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary" sx={{ flexGrow: 1 }}>
                Filter by category, search and inspect products.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
