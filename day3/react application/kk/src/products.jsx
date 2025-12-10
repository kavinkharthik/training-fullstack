import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  CircularProgress,
  Rating,
  Chip,
  Badge,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState({});
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((response) => {
        console.log(response.data);
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('There was an error fetching the products!', error);
        setLoading(false);
      });
  }, []);

  const toggleFavorite = (productId) => {
    setFavorites((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
        flexDirection="column"
        gap={2}
      >
        <CircularProgress size={60} sx={{ color: 'white' }} />
        <Typography sx={{ color: 'white', fontSize: 18, fontWeight: 500 }}>
          Loading Amazing Products...
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Grid container spacing={4}>
        {products.map((product, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={product.id}
            sx={{
              animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
              '@keyframes fadeInUp': {
                from: {
                  opacity: 0,
                  transform: 'translateY(40px)',
                },
                to: {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            <Card
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.7)',
                position: 'relative',
                ...(hoveredId === product.id && {
                  transform: 'translateY(-16px)',
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
                }),
              }}
            >
              {/* Badge */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  zIndex: 10,
                  animation: hoveredId === product.id ? 'pulse 0.6s' : 'none',
                  '@keyframes pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.1)' },
                  },
                }}
              >
                <Badge
                  badgeContent={
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)',
                        color: 'white',
                        px: 1.2,
                        py: 0.5,
                        borderRadius: 2,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      <LocalFireDepartmentIcon sx={{ fontSize: 14 }} />
                      SALE
                    </Box>
                  }
                />
              </Box>

              {/* Image Container */}
              <Box
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  height: 220,
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={product.image}
                  alt={product.title}
                  sx={{
                    objectFit: 'contain',
                    p: 2,
                    transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: hoveredId === product.id ? 'scale(1.1) rotate(2deg)' : 'scale(1)',
                  }}
                />
              </Box>

              {/* Content */}
              <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                {/* Category Chip */}
                <Chip
                  label={product.category}
                  size="small"
                  sx={{
                    my: 1,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                  }}
                />

                {/* Title */}
                <Typography
                  gutterBottom
                  variant="h6"
                  component="h2"
                  sx={{
                    fontWeight: 700,
                    display: '-webkit-box',
                    overflow: 'hidden',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: 2,
                    height: '56px',
                    color: '#2d3748',
                    lineHeight: 1.3,
                    mt: 1,
                  }}
                >
                  {product.title}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{
                    my: 1.5,
                    display: '-webkit-box',
                    overflow: 'hidden',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: 2,
                    height: '40px',
                    color: '#718096',
                    fontSize: '0.85rem',
                  }}
                >
                  {product.description}
                </Typography>

                {/* Rating & Price Section */}
                <Box sx={{ my: 2 }}>
                  {product.rating && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Rating
                        value={product.rating.rate}
                        readOnly
                        size="small"
                        sx={{
                          '& .MuiRating-iconFilled': {
                            color: '#FFB74D',
                          },
                        }}
                      />
                      <Typography variant="caption" sx={{ color: '#a0aec0' }}>
                        ({product.rating.count})
                      </Typography>
                    </Box>
                  )}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: '1.8rem',
                    }}
                  >
                    ${product.price.toFixed(2)}
                  </Typography>
                </Box>
              </CardContent>

              {/* Actions */}
              <CardActions sx={{ pt: 0, gap: 1 }}>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<ShoppingCartIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    fontWeight: 600,
                    py: 1.2,
                    transition: 'all 0.3s',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2, #667eea)',
                      transform: 'scale(1.02)',
                    },
                  }}
                >
                  Add Cart
                </Button>
                <Button
                  size="large"
                  onClick={() => toggleFavorite(product.id)}
                  sx={{
                    color: favorites[product.id] ? '#FF6B6B' : '#cbd5e0',
                    transition: 'all 0.3s',
                    '&:hover': {
                      color: '#FF6B6B',
                      transform: 'scale(1.2)',
                    },
                  }}
                >
                  {favorites[product.id] ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Products;