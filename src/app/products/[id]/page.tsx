'use client';

import { useEffect, use, useState } from 'react';
import { 
  Container, Typography, Box, Paper, Grid, Button, 
  CircularProgress, Alert, Rating, Chip, Divider, IconButton
} from '@mui/material';
import { useProductStore } from '@/store/productStore';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';

export default function SingleProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { selectedProduct, loading, error, fetchProductById } = useProductStore();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    fetchProductById(resolvedParams.id);
  }, [resolvedParams.id, fetchProductById]);

  const maxSteps = selectedProduct?.images?.length || 0;

  const handleNext = () => setActiveStep((prev) => (prev + 1) % maxSteps);
  const handleBack = () => setActiveStep((prev) => (prev - 1 + maxSteps) % maxSteps);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Button 
        component={Link} 
        href="/products" 
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && selectedProduct && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              {maxSteps > 0 ? (
                <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {maxSteps > 1 && (
                    <IconButton onClick={handleBack} sx={{ position: 'absolute', left: 0, zIndex: 2 }}>
                      <KeyboardArrowLeft />
                    </IconButton>
                  )}
                  <Box
                    component="img"
                    sx={{
                      height: 400,
                      display: 'block',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      bgcolor: '#f8f9fa',
                      borderRadius: 2
                    }}
                    src={selectedProduct.images[activeStep]}
                    alt={`Image ${activeStep + 1}`}
                  />
                  {maxSteps > 1 && (
                    <IconButton onClick={handleNext} sx={{ position: 'absolute', right: 0, zIndex: 2 }}>
                      <KeyboardArrowRight />
                    </IconButton>
                  )}
                </Box>
              ) : (
                <Box
                  component="img"
                  sx={{
                    height: 400,
                    display: 'block',
                    width: '100%',
                    objectFit: 'contain',
                    bgcolor: '#f8f9fa',
                    borderRadius: 2
                  }}
                  src={selectedProduct.thumbnail}
                  alt={selectedProduct.title}
                />
              )}
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" color="textSecondary">
                {selectedProduct.category}
              </Typography>
              <Typography variant="h4" gutterBottom>
                {selectedProduct.title}
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Rating value={selectedProduct.rating} readOnly precision={0.1} />
                <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                  ({selectedProduct.rating} rating)
                </Typography>
              </Box>

              <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold', mb: 3 }}>
                ${selectedProduct.price.toFixed(2)}
              </Typography>

              <Typography variant="body1" paragraph>
                {selectedProduct.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>Specifications</Typography>
              
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                {(selectedProduct as any).tags?.map((tag: string) => (
                  <Chip key={tag} label={tag} variant="outlined" />
                ))}
              </Box>

              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Brand</Typography>
                  <Typography>{(selectedProduct as any).brand || 'N/A'}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Stock</Typography>
                  <Typography>{(selectedProduct as any).stock} units</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">SKU</Typography>
                  <Typography>{(selectedProduct as any).sku}</Typography>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary">Weight</Typography>
                  <Typography>{(selectedProduct as any).weight} kg</Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
}
