import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_API;

// BOOK SINGLE ORDER TO STEADFAST
export const createSteadfastParcel = async (orderId: string) => {
  const response = await axios.post(`${BASE_URL}/steadfast/create/${orderId}`);

  return response.data;
};

// reset booking

export const resetBooking = async (orderId: string) => {
  const response = await axios.post(`${BASE_URL}/steadfast/reset/${orderId}`);
  return response.data;
};
