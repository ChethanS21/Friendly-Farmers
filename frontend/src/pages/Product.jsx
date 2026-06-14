// // import React, { useContext, useEffect, useState } from 'react';
// // import { useParams } from 'react-router-dom';
// // import { ShopContext } from '../context/ShopContext';
// // import { assets } from '../assets/assets';
// // import RelatedProducts from '../components/RelatedProducts';
// // import axios from 'axios';
// // import { toast } from 'react-toastify';

// // const Product = () => {
// //   const { productId } = useParams();
// //   const { products, currency, addToCart } = useContext(ShopContext);

// //   const [productData, setProductData] = useState(null);
// //   const [image, setImage] = useState('');
// //   const [size, setSize] = useState('');
// //   const [reviews, setReviews] = useState([]);
// //   const [comment, setComment] = useState('');
// //   const [rating, setRating] = useState(5);
// //   const [loadingReviews, setLoadingReviews] = useState(false);
// //   const [submittingReview, setSubmittingReview] = useState(false);

// //   // Fetch product info from context products list
// //   const fetchProductData = () => {
// //     if (!Array.isArray(products)) return;
// //     const foundProduct = products.find((item) => item._id === productId);
// //     if (foundProduct) {
// //       setProductData(foundProduct);
// //       setImage(foundProduct.image?.[0] || '');
// //       setSize(foundProduct.sizes?.[0] || '');
// //     }
// //   };

// //   // Fetch reviews for product
// //   const fetchReviews = async () => {
// //     setLoadingReviews(true);
// //     try {
// //       const res = await axios.get(`/api/reviews/${productId}`);
// //       if (Array.isArray(res.data)) {
// //         setReviews(res.data);
// //       } else {
// //         setReviews([]);
// //       }
// //     } catch (err) {
// //       console.error("Failed to fetch reviews", err);
// //       setReviews([]);
// //     } finally {
// //       setLoadingReviews(false);
// //     }
// //   };

// //   // Submit new review
// //   const handleReviewSubmit = async () => {
// //     const user = JSON.parse(localStorage.getItem('user'));

// //     if (!user?._id) {
// //       toast.error("Please login to submit a review.");
// //       return;
// //     }
// //     if (!comment.trim()) {
// //       toast.error("Please write a comment.");
// //       return;
// //     }
// //     if (!rating) {
// //       toast.error("Please provide a rating.");
// //       return;
// //     }

// //     setSubmittingReview(true);

// //     try {
// //       const response = await axios.post('/api/reviews', {
// //         productId,
// //         userId: user._id,
// //         rating,
// //         comment,
// //       });

// //       if (response.data.success) {
// //         toast.success("Review submitted!");
// //         setComment('');
// //         setRating(5);
// //         await fetchReviews(); // refresh reviews after submit
// //       } else {
// //         toast.error(response.data.message || "Failed to submit review.");
// //       }
// //     } catch (error) {
// //       console.error("Failed to submit review", error);
// //       toast.error("Error submitting review. Please try again.");
// //     } finally {
// //       setSubmittingReview(false);
// //     }
// //   };

// //   // Initial fetch
// //   useEffect(() => {
// //     fetchProductData();
// //     fetchReviews();
// //   }, [productId, products]);

// //   if (!productData) {
// //     return <div>Loading product...</div>;
// //   }

// //   return (
// //     <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
// //       {/* Product Info */}
// //       <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
// //         {/* Images */}
// //         <div className='flex flex-row sm:flex-row gap-3 sm:gap-5 w-full'>
// //           <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
// //             {productData?.image?.map((item, index) => (
// //               <img
// //                 onClick={() => setImage(item)}
// //                 src={item}
// //                 key={index}
// //                 className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
// //                 alt={`product-img-${index}`}
// //               />
// //             ))}
// //           </div>
// //           <div className='w-full sm:w-[80%]'>
// //             <img className='w-full h-auto' src={image} alt="product" />
// //           </div>
// //         </div>

// //         {/* Details */}
// //         <div className='flex-1'>
// //           <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
// //           <div className='flex items-center gap-1 mt-2'>
// //             {[...Array(4)].map((_, i) => (
// //               <img key={i} src={assets.star_icon} alt="star" className="w-3.5" />
// //             ))}
// //             <img src={assets.star_dull_icon} alt="star dull" className="w-3.5" />
// //             <p className='pl-2'>(122)</p>
// //           </div>
// //           <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
// //           <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
// //           <div className='flex flex-col gap-4 my-8'>
// //             <p>Select quantity</p>
// //             <div className='flex gap-2'>
// //               {productData?.sizes?.map((item, index) => (
// //                 <button
// //                   onClick={() => setSize(item)}
// //                   className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
// //                   key={index}
// //                 >
// //                   {item}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //           <button
// //             onClick={() => addToCart(productData._id, size)}
// //             className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
// //           >
// //             ADD TO CART
// //           </button>
// //           <hr className='mt-8 sm:w-4/5' />
// //           <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
// //             <p>100% Original product</p>
// //             <p>Cash on delivery is available on this product</p>
// //             <p>Product from the Farmer name Chethan</p>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Description and Reviews */}
// //       <div className='mt-20'>
// //         <div className='flex'>
// //           <b className='border px-5 py-3 text-sm'>Description</b>
// //           <p className='border px-5 py-3 text-sm'>Reviews ({reviews.length || 0})</p>
// //         </div>
// //         <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
// //           <p>{productData.description}</p>
// //         </div>

// //         {/* Reviews List */}
// //         <div className='mt-6'>
// //           <h2 className='text-xl font-bold mb-2'>Customer Reviews</h2>
// //           {loadingReviews ? (
// //             <p>Loading reviews...</p>
// //           ) : reviews.length > 0 ? (
// //             reviews.map((rev, i) => (
// //               <div key={i} className="mb-3 border-b pb-2">
// //                 <div className="font-semibold">{rev.userId?.name || 'Anonymous'}</div>
// //                 <div>{'⭐'.repeat(rev.rating)}</div>
// //                 <div>{rev.comment}</div>
// //               </div>
// //             ))
// //           ) : (
// //             <p className='text-gray-600'>No reviews yet.</p>
// //           )}
// //         </div>

// //         {/* Submit Review */}
// //         <div className="mt-6">
// //           <h3 className="text-lg font-bold mb-2">Leave a Review</h3>
// //           <select
// //             value={rating}
// //             onChange={(e) => setRating(Number(e.target.value))}
// //             className="block border p-2"
// //             disabled={submittingReview}
// //           >
// //             {[1, 2, 3, 4, 5].map((r) => (
// //               <option key={r} value={r}>{r} Star</option>
// //             ))}
// //           </select>
// //           <textarea
// //             value={comment}
// //             onChange={(e) => setComment(e.target.value)}
// //             placeholder="Write your review..."
// //             className="block w-full mt-2 p-2 border"
// //             disabled={submittingReview}
// //           />
// //           <button
// //             onClick={handleReviewSubmit}
// //             className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
// //             disabled={submittingReview}
// //           >
// //             {submittingReview ? 'Submitting...' : 'Submit Review'}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Related Products */}
// //       <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
// //     </div>
// //   );
// // };

// // export default Product;
// import React, { useContext, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import { assets } from '../assets/assets';
// import RelatedProducts from '../components/RelatedProducts';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const Product = () => {
//   const { productId } = useParams();
//   const { products, currency, addToCart } = useContext(ShopContext);

//   const [productData, setProductData] = useState(null);
//   const [image, setImage] = useState('');
//   const [size, setSize] = useState('1'); // Default 1kg
//   const [reviews, setReviews] = useState([]);
//   const [comment, setComment] = useState('');
//   const [rating, setRating] = useState(5);
//   const [loadingReviews, setLoadingReviews] = useState(false);
//   const [submittingReview, setSubmittingReview] = useState(false);

//   // Fetch product info from context products list
//   const fetchProductData = () => {
//     if (!Array.isArray(products)) return;
//     const foundProduct = products.find((item) => item._id === productId);
//     if (foundProduct) {
//       setProductData(foundProduct);
//       setImage(foundProduct.image?.[0] || '');
//       setSize(foundProduct.sizes?.[0] || '1');
//     }
//   };

//   // Fetch reviews for product
//   const fetchReviews = async () => {
//     setLoadingReviews(true);
//     try {
//       const res = await axios.get(`/api/reviews/${productId}`);
//       if (Array.isArray(res.data)) {
//         setReviews(res.data);
//       } else {
//         setReviews([]);
//       }
//     } catch (err) {
//       console.error("Failed to fetch reviews", err);
//       setReviews([]);
//     } finally {
//       setLoadingReviews(false);
//     }
//   };

//   // Submit new review
//   const handleReviewSubmit = async () => {
//     const user = JSON.parse(localStorage.getItem('user'));

//     if (!user?._id) {
//       toast.error("Please login to submit a review.");
//       return;
//     }
//     if (!comment.trim()) {
//       toast.error("Please write a comment.");
//       return;
//     }
//     if (!rating) {
//       toast.error("Please provide a rating.");
//       return;
//     }

//     setSubmittingReview(true);

//     try {
//       const response = await axios.post('/api/reviews', {
//         productId,
//         userId: user._id,
//         rating,
//         comment,
//       });

//       if (response.data.success) {
//         toast.success("Review submitted!");
//         setComment('');
//         setRating(5);
//         await fetchReviews(); // refresh reviews after submit
//       } else {
//         toast.error(response.data.message || "Failed to submit review.");
//       }
//     } catch (error) {
//       console.error("Failed to submit review", error);
//       toast.error("Error submitting review. Please try again.");
//     } finally {
//       setSubmittingReview(false);
//     }
//   };

//   // Initial fetch
//   useEffect(() => {
//     fetchProductData();
//     fetchReviews();
//   }, [productId, products]);

//   if (!productData) {
//     return <div>Loading product...</div>;
//   }

//   const parsedSize = parseInt(size || '1');
//   const totalPrice = productData.price * parsedSize;

//   return (
//     <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
//       {/* Product Info */}
//       <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
//         {/* Images */}
//         <div className='flex flex-row sm:flex-row gap-3 sm:gap-5 w-full'>
//           <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
//             {productData?.image?.map((item, index) => (
//               <img
//                 onClick={() => setImage(item)}
//                 src={item}
//                 key={index}
//                 className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
//                 alt={`product-img-${index}`}
//               />
//             ))}
//           </div>
//           <div className='w-full sm:w-[80%]'>
//             <img className='w-full h-auto' src={image} alt="product" />
//           </div>
//         </div>

//         {/* Details */}
//         <div className='flex-1'>
//           <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
//           <div className='flex items-center gap-1 mt-2'>
//             {[...Array(4)].map((_, i) => (
//               <img key={i} src={assets.star_icon} alt="star" className="w-3.5" />
//             ))}
//             <img src={assets.star_dull_icon} alt="star dull" className="w-3.5" />
//             <p className='pl-2'>(122)</p>
//           </div>

//           {/* Dynamic Price */}
//           <p className='mt-5 text-3xl font-medium'>
//             {currency}{totalPrice}
//             <span className='ml-2 text-sm text-gray-600'>({parsedSize}kg)</span>
//           </p>

//           <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

//           {/* Quantity Selection */}
//           <div className='flex flex-col gap-4 my-8'>
//             <p>Select quantity</p>
//             <div className='flex gap-2'>
//               {productData?.sizes?.map((item, index) => (
//                 <button
//                   onClick={() => setSize(item)}
//                   className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
//                   key={index}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Add to Cart */}
//           <button
//             onClick={() => addToCart(productData._id, size)}
//             className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
//           >
//             ADD TO CART
//           </button>

//           <hr className='mt-8 sm:w-4/5' />
//           <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
//             <p>100% Original product</p>
//             <p>Cash on delivery is available on this product</p>
//             <p>Product from the Farmer name Chethan</p>
//           </div>
//         </div>
//       </div>

//       {/* Description and Reviews */}
//       <div className='mt-20'>
//         <div className='flex'>
//           <b className='border px-5 py-3 text-sm'>Description</b>
//           <p className='border px-5 py-3 text-sm'>Reviews ({reviews.length || 0})</p>
//         </div>
//         <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
//           <p>{productData.description}</p>
//         </div>

//         {/* Reviews List */}
//         <div className='mt-6'>
//           <h2 className='text-xl font-bold mb-2'>Customer Reviews</h2>
//           {loadingReviews ? (
//             <p>Loading reviews...</p>
//           ) : reviews.length > 0 ? (
//             reviews.map((rev, i) => (
//               <div key={i} className="mb-3 border-b pb-2">
//                 <div className="font-semibold">{rev.userId?.name || 'Anonymous'}</div>
//                 <div>{'⭐'.repeat(rev.rating)}</div>
//                 <div>{rev.comment}</div>
//               </div>
//             ))
//           ) : (
//             <p className='text-gray-600'>No reviews yet.</p>
//           )}
//         </div>

//         {/* Submit Review */}
//         <div className="mt-6">
//           <h3 className="text-lg font-bold mb-2">Leave a Review</h3>
//           <select
//             value={rating}
//             onChange={(e) => setRating(Number(e.target.value))}
//             className="block border p-2"
//             disabled={submittingReview}
//           >
//             {[1, 2, 3, 4, 5].map((r) => (
//               <option key={r} value={r}>{r} Star</option>
//             ))}
//           </select>
//           <textarea
//             value={comment}
//             onChange={(e) => setComment(e.target.value)}
//             placeholder="Write your review..."
//             className="block w-full mt-2 p-2 border"
//             disabled={submittingReview}
//           />
//           <button
//             onClick={handleReviewSubmit}
//             className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
//             disabled={submittingReview}
//           >
//             {submittingReview ? 'Submitting...' : 'Submit Review'}
//           </button>
//         </div>
//       </div>

//       {/* Related Products */}
//       <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
//     </div>
//   );
// };

// export default Product;

import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import axios from 'axios';
import { toast } from 'react-toastify';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('1');
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchProductData = () => {
    if (!Array.isArray(products)) return;
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductData(foundProduct);
      setImage(foundProduct.image?.[0] || '');
      setSize(foundProduct.sizes?.[0] || '1');
    }
  };

  const fetchReviews = async () => {
    setLoadingReviews(true);
    try {
      const res = await axios.get(`/api/reviews/${productId}`);
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch reviews", err);
      setReviews([]);
    } finally {
      setLoadingReviews(false);
    }
  };

  const handleReviewSubmit = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user?._id) return toast.error("Please login to submit a review.");
    if (!comment.trim()) return toast.error("Please write a comment.");
    if (!rating) return toast.error("Please provide a rating.");

    setSubmittingReview(true);
    try {
      const response = await axios.post('/api/reviews', {
        productId,
        userId: user._id,
        rating,
        comment,
      });

      if (response.data.success) {
        toast.success("Review submitted!");
        setComment('');
        setRating(5);
        fetchReviews();
      } else {
        toast.error(response.data.message || "Failed to submit review.");
      }
    } catch (error) {
      console.error("Failed to submit review", error);
      toast.error("Error submitting review. Please try again.");
    } finally {
      setSubmittingReview(false);
    }
  };

  useEffect(() => {
    fetchProductData();
    fetchReviews();
  }, [productId, products]);

  if (!productData) return <div>Loading product...</div>;

  const parsedSize = parseInt(size || '1');
  const totalPrice = productData.price * parsedSize;

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product Info */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Images */}
        <div className='flex flex-row sm:flex-row gap-3 sm:gap-5 w-full'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData?.image?.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className='w-[24%] sm:w-full sm:h-24 object-cover rounded-md cursor-pointer mb-2'
                alt={`product-img-${index}`}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%] flex justify-center items-center'>
            <img
              className='w-full h-[300px] sm:h-[400px] object-contain rounded-md'
              src={image}
              alt="product"
            />
          </div>
        </div>

        {/* Details */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} alt="star" className="w-3.5" />
            ))}
            <img src={assets.star_dull_icon} alt="star dull" className="w-3.5" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>
            {currency}{totalPrice}
            <span className='ml-2 text-sm text-gray-600'>({parsedSize}kg)</span>
          </p>

          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

          <div className='flex flex-col gap-4 my-8'>
            <p>Select quantity</p>
            <div className='flex gap-2'>
              {productData?.sizes?.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(productData._id, size)}
            className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Product from the Farmer name Chethan</p>
          </div>
        </div>
      </div>

      {/* Description and Reviews */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews ({reviews.length || 0})</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>{productData.description}</p>
        </div>

        {/* Reviews List */}
        <div className='mt-6'>
          <h2 className='text-xl font-bold mb-2'>Customer Reviews</h2>
          {loadingReviews ? (
            <p>Loading reviews...</p>
          ) : reviews.length > 0 ? (
            reviews.map((rev, i) => (
              <div key={i} className="mb-3 border-b pb-2">
                <div className="font-semibold">{rev.userId?.name || 'Anonymous'}</div>
                <div>{'⭐'.repeat(rev.rating)}</div>
                <div>{rev.comment}</div>
              </div>
            ))
          ) : (
            <p className='text-gray-600'>No reviews yet.</p>
          )}
        </div>

        {/* Submit Review */}
        <div className="mt-6">
          <h3 className="text-lg font-bold mb-2">Leave a Review</h3>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="block border p-2"
            disabled={submittingReview}
          >
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>{r} Star</option>
            ))}
          </select>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review..."
            className="block w-full mt-2 p-2 border"
            disabled={submittingReview}
          />
          <button
            onClick={handleReviewSubmit}
            className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
            disabled={submittingReview}
          >
            {submittingReview ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      </div>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  );
};

export default Product;
