'use client';

import { useEffect, useState, useCallback } from 'react';
import { 
  Container, Typography, TextField, Box, 
  Grid, Card, CardMedia, CardContent, CardActions,
  Pagination, Button, CircularProgress, Alert, 
  MenuItem, Select, FormControl, InputLabel, Rating, SelectChangeEvent
} from '@mui/material';
import { useProductStore } from '@/store/productStore';
import Link from 'next/link';

export default function ProductsPage() {
  const { products, total, loading, error, categories, fetchProducts, fetchCategories } = useProductStore();
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const loadProducts = useCallback(() => {
    // API pagination is 0-indexed for skip
    const skip = (page - 1) * rowsPerPage;
    fetchProducts(skip, rowsPerPage, searchTerm, category);
  }, [page, rowsPerPage, searchTerm, category, fetchProducts]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCategory(''); // Clear category when searching
    setPage(1);
  };

  const handleCategoryChange = (e: SelectChangeEvent) => {
    setCategory(e.target.value);
    setSearchTerm(''); // Clear search when selecting category
    setPage(1);
  };

  const totalPages = Math.ceil(total / rowsPerPage);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <TextField 
          label="Search Products" 
          variant="outlined" 
          size="small" 
          value={searchTerm}
          onChange={handleSearch}
          sx={{ flexGrow: 1, minWidth: '200px' }}
        />
        <FormControl size="small" sx={{ minWidth: '200px' }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={handleCategoryChange}
          >
            <MenuItem value=""><em>All</em></MenuItem>
            {categories.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading && products.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={product.thumbnail}
                    alt={product.title}
                    sx={{ objectFit: 'contain', p: 2, bgcolor: '#f8f9fa' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" color="textSecondary" gutterBottom sx={{ textTransform: 'uppercase', fontSize: '0.75rem' }}>
                      {product.category}
                    </Typography>
                    <Typography variant="h6" component="div" sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1, display: '-webkit-box', overflow: 'hidden', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2 }}>
                      {product.title}
                    </Typography>
                    <Rating value={product.rating} readOnly size="small" sx={{ mb: 1 }} />
                    <Typography variant="h6" color="primary">
                      ${product.price.toFixed(2)}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button 
                      size="small" 
                      component={Link} 
                      href={`/products/${product.id}`}
                      fullWidth
                      variant="contained"
                      disableElevation
                    >
                      View Details
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
            {products.length === 0 && !loading && (
              <Grid size={{ xs: 12 }}>
                <Box sx={{ textAlign: 'center', p: 4 }}>
                  <Typography variant="h6" color="textSecondary">No products found.</Typography>
                </Box>
              </Grid>
            )}
          </Grid>
          
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 4 }}>
              <Pagination 
                count={totalPages} 
                page={page} 
                onChange={handlePageChange} 
                color="primary" 
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
