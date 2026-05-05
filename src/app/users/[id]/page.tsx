'use client';

import { useEffect, use } from 'react';
import { Container, Typography, Box, Paper, Grid, Button, CircularProgress, Alert, Avatar } from '@mui/material';
import { useUserStore } from '@/store/userStore';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function SingleUserPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { selectedUser, loading, error, fetchUserById } = useUserStore();

  useEffect(() => {
    fetchUserById(resolvedParams.id);
  }, [resolvedParams.id, fetchUserById]);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Button 
        component={Link} 
        href="/users" 
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && selectedUser && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 4 }} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar 
                src={selectedUser.image} 
                sx={{ width: 150, height: 150, mb: 2 }}
              />
              <Typography variant="h5">
                {selectedUser.firstName} {selectedUser.lastName}
              </Typography>
              <Typography color="textSecondary">
                {selectedUser.company.title}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 8 }}>
              <Typography variant="h6" gutterBottom>Personal Information</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Email</Typography>
                  <Typography>{selectedUser.email}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Phone</Typography>
                  <Typography>{selectedUser.phone}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Gender</Typography>
                  <Typography sx={{ textTransform: 'capitalize' }}>{selectedUser.gender}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Age</Typography>
                  <Typography>{(selectedUser as any).age}</Typography>
                </Grid>
              </Grid>

              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom>Company Information</Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 6 }}>
                    <Typography variant="subtitle2" color="textSecondary">Company</Typography>
                    <Typography>{selectedUser.company.name}</Typography>
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <Typography variant="subtitle2" color="textSecondary">Department</Typography>
                    <Typography>{(selectedUser as any).company.department}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
}
