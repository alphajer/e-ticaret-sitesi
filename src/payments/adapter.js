export async function createPaymentSession(order) {
  await new Promise((resolve) => window.setTimeout(resolve, 250));
  return {
    id: `PAY-${Date.now()}`,
    status: "created",
    amount: order.totals?.total || 0,
  };
}

export async function confirmPayment(session) {
  await new Promise((resolve) => window.setTimeout(resolve, 250));
  return {
    ok: true,
    sessionId: session.id,
    status: "confirmed",
  };
}
