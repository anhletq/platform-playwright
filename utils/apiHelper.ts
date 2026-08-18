import { APIRequestContext } from '@playwright/test';

export async function restoreProfileName(
  request: APIRequestContext,
  token: string,
  name: string
) {
  const response = await request.patch(
    'https://testing.platformforge.dev/api/profile',
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      multipart: {
        name
      }
    }
  );

  console.log(
    'Cleanup status:',
    response.status()
  );

  return response;
}

export async function loginApi(
  request: APIRequestContext
) {
  const response = await request.post(
    'https://testing.platformforge.dev/api/auth/login',
    {
      data: {
        username: 'admin',
        password: 'password123'
      }
    }
  );

  return await response.json();
}

export async function createOrder(
  request: APIRequestContext,
  token: string,
  orderData: any
) {
  return await request.post(
    'https://testing.platformforge.dev/api/orders',
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      data: {
        items: orderData.items,
        recipientName: orderData.recipientName,
        recipientPhone: orderData.recipientPhone,
        address: orderData.address,
        paymentMethod: orderData.paymentMethod,
        paymentIntentId: null,
        totalPrice: orderData.totalPrice
      }
    }
  );
}