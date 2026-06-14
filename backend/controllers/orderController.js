// //import {currency} from "../../admin/src/App.jsx"
// import orderModel from "../models/orderModel.js";
// import userModel from "../models/userModel.js";
// import Stripe from 'stripe';

// // Global variables
// const currency = 'inr';
// const deliveryCharge = 10;

// // Stripe gateway initialization
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// // ✅ COD Order
// const placeOrder = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;

//     const orderData = {
//       userId,
//       items,
//       address,
//       amount,
//       paymentMethod: "COD",
//       payment: false,
//       status: "Pending",
//       date: Date.now()
//     };

//     const newOrder = new orderModel(orderData);
//     await newOrder.save();

//     // Clear user cart
//     await userModel.findByIdAndUpdate(userId, { cartData: {} });

//     res.json({ success: true, message: "Order Placed" });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// // ✅ Stripe Order - Payment Step
// const placeOrderStripe = async (req, res) => {
//   try {
//     const { userId, items, amount, address } = req.body;
//     const { origin } = req.headers;

//     const orderData = {
//       userId,
//       items,
//       address,
//       amount,
//       paymentMethod: "Stripe",
//       payment: false,
//       status: "Pending",
//       date: Date.now()
//     };

//     const newOrder = new orderModel(orderData);
//     await newOrder.save();

//     const line_items = items.map((item) => ({
//       price_data: {
//         currency:currency,
//         product_data: {
//           name: item.name
//         },
//         unit_amount: item.price * 100
//       },
//       quantity: item.quantity
//     }));

//     line_items.push({
//       price_data: {
//         currency:currency,
//         product_data: {
//           name: "Delivery Charges"
//         },
//         unit_amount: deliveryCharge * 100
//       },
//       quantity: 1
//     });

//     const session = await stripe.checkout.sessions.create({
//       success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
//       cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
//       line_items,
//       mode: 'payment',
//     });

//     res.json({ success: true, session_url: session.url });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// // ✅ Verify Stripe Payment & Clear Cart
// const verifyStripePayment = async (req, res) => {

//   const {orderId,success,userId} =req.body

//   try {
//     if (success === "true") {
//       await orderModel.findByIdAndUpdate(orderId,{payment:true});
//       await userModel.findByIdAndUpdate(userId,{cartData:{}})
//       res.json({success:true});      
//     } else{
//       await orderModel.findByIdAndDelete(orderId)
//       res.json({success:false})
//     }

//   } catch (error) {
//     console.log(error)
//     res.json({success:false,message:error.message})
    
//   }
// }
// //   try {
// //     const { success, orderId } = req.query;

// //     if (success === "true") {
// //       await orderModel.findByIdAndUpdate(orderId, {
// //         payment: true,
// //         status: "Paid"
// //       });

// //       const order = await orderModel.findById(orderId);
// //       await userModel.findByIdAndUpdate(order.userId, { cartData: {} });

// //       res.redirect('/ordersuccess'); // Redirect to frontend success page
// //     } else {
// //       res.redirect('/orderfailed'); // Redirect to frontend failure page
// //     }

// //   } catch (error) {
// //     console.log(error);
// //     res.status(500).send("Payment verification failed");
// //   }
// // };

// // Placeholder for RazorPay (if needed)
// const placeOrderRazorPay = async (req, res) => {
//   // Implement RazorPay if needed
//   res.json({ success: false, message: "RazorPay not implemented yet" });
// };

// // ✅ Admin: All Orders
// const allOrders = async (req, res) => {
//   try {
//     const orders = await orderModel.find({});
//     res.json({ success: true, orders });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// // ✅ User Orders
// const userOrders = async (req, res) => {
//   try {
//     const { userId } = req.body;
//     const orders = await orderModel.find({ userId });
//     res.json({ success: true, orders });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// // ✅ Admin: Update Status
// const updateStatus = async (req, res) => {
//   try {
//     const { orderId, status } = req.body;
//     await orderModel.findByIdAndUpdate(orderId, { status });
//     res.json({ success: true, message: "Status Updated" });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// export {
//   placeOrder,
//   placeOrderStripe,
//   verifyStripePayment,
//   placeOrderRazorPay,
//   allOrders,
//   userOrders,
//   updateStatus
// };

import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe';

const currency = 'inr';
const deliveryCharge = 10;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ COD Order
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      status: "Pending",
      date: Date.now()
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Stripe Order - Create Checkout Session Only
const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const line_items = items.map((item) => ({
      price_data: {
        currency,
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency,
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      line_items,
      mode: "payment",
      metadata: {
        userId,
        amount: amount,
        address: JSON.stringify(address),
        items: JSON.stringify(items),
      },
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Verify Stripe Payment and Create Order
const verifyStripePayment = async (req, res) => {
  const { session_id } = req.body;

  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status === "paid") {
      const userId = session.metadata.userId;
      const address = JSON.parse(session.metadata.address);
      const amount = session.metadata.amount;
      const items = JSON.parse(session.metadata.items);

      const orderData = {
        userId,
        items,
        address,
        amount,
        paymentMethod: "Stripe",
        payment: true,
        status: "Pending",
        date: Date.now(),
      };

      const newOrder = new orderModel(orderData);
      await newOrder.save();

      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      res.json({ success: true });
    } else {
      res.json({ success: false, message: "Payment not completed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Placeholder for RazorPay
const placeOrderRazorPay = async (req, res) => {
  res.json({ success: false, message: "RazorPay not implemented yet" });
};

// ✅ Admin: All Orders
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ User Orders
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ✅ Admin: Update Status
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  verifyStripePayment,
  placeOrderRazorPay,
  allOrders,
  userOrders,
  updateStatus,
};
