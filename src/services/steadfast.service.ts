
export const checkSteadfastFraud = async (phone: string) => {
  const cleanPhone = phone.replace(/\D/g, "");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_API}/courier-fraud-check/steadfast/${encodeURIComponent(cleanPhone)}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Fraud check failed");
  }

  return result;
};
