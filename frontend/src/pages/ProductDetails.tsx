import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { 
  HeartIcon, 
  ChatBubbleLeftIcon, 
  ShareIcon,
  StarIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: string;
  size: string;
  condition: string;
  status: string;
  createdAt: string;
  sellerId: {
    _id: string;
    username: string;
    profilePic: string;
    bio?: string;
    ratings?: {
      seller: { rating: number; count: number };
    };
  };
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      toast.error('Failed to fetch product details');
    } finally {
      setLoading(false);
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (isWishlisted) {
        await axios.delete(`/api/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsWishlisted(false);
        toast.success('Removed from wishlist');
      } else {
        await axios.post(`/api/wishlist/${id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsWishlisted(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleContactSeller = () => {
    if (!isAuthenticated) {
      toast.error('Please login to contact seller');
      return;
    }
    // Navigate to chat page
    navigate(`/chat/${product?.sellerId._id}`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.title,
          text: product?.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li><button onClick={() => navigate('/shop')} className="hover:text-gray-700">Shop</button></li>
            <li>/</li>
            <li><span className="text-gray-900">{product.title}</span></li>
          </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-w-1 aspect-h-1 rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={product.images[selectedImage] || '/placeholder-image.jpg'}
                alt={product.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-blue-500' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="mt-10 lg:mt-0">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              {/* Status badge */}
              <div className="flex items-center justify-between mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  product.status === 'active' ? 'bg-green-100 text-green-800' :
                  product.status === 'sold' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={handleWishlist}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    {isWishlisted ? (
                      <HeartSolidIcon className="h-6 w-6 text-red-500" />
                    ) : (
                      <HeartIcon className="h-6 w-6 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <ShareIcon className="h-6 w-6 text-gray-400" />
                  </button>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {product.condition}
                  </span>
                  <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    Size {product.size}
                  </span>
                </div>
              </div>

              {/* Seller info */}
              <div className="border-t border-b border-gray-200 py-6 my-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={product.sellerId.profilePic || '/default-avatar.png'}
                    alt={product.sellerId.username}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {product.sellerId.username}
                    </h3>
                    {product.sellerId.ratings?.seller && (
                      <div className="flex items-center space-x-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(product.sellerId.ratings!.seller.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          ({product.sellerId.ratings.seller.count} reviews)
                        </span>
                      </div>
                    )}
                  </div>
                  <CheckBadgeIcon className="h-6 w-6 text-blue-500" />
                </div>
                {product.sellerId.bio && (
                  <p className="mt-2 text-sm text-gray-600">{product.sellerId.bio}</p>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Product details */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <span className="text-sm font-medium text-gray-900">Category</span>
                  <p className="text-sm text-gray-600">{product.category}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-900">Listed</span>
                  <p className="text-sm text-gray-600">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Actions */}
              {product.status === 'active' && (
                <div className="space-y-4">
                  {user && user.id !== product.sellerId._id ? (
                    <>
                      <button
                        onClick={handleContactSeller}
                        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <ChatBubbleLeftIcon className="h-5 w-5" />
                        <span>Contact Seller</span>
                      </button>
                      <p className="text-xs text-gray-500 text-center">
                        Message the seller to arrange purchase
                      </p>
                    </>
                  ) : user && user.id === product.sellerId._id ? (
                    <div className="text-center py-4">
                      <p className="text-gray-600">This is your listing</p>
                      <button
                        onClick={() => navigate(`/profile`)}
                        className="mt-2 text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Manage in Profile
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-gray-600 mb-2">Please login to contact seller</p>
                      <button
                        onClick={() => navigate('/login')}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Login
                      </button>
                    </div>
                  )}
                </div>
              )}

              {product.status === 'sold' && (
                <div className="text-center py-4">
                  <p className="text-gray-600 font-medium">This item has been sold</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
