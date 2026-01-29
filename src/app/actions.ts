'use server';

// A lógica de pagamento foi movida para as rotas de API em /api/create-payment e /api/check-payment.
// Este arquivo foi mantido para referência, mas suas funções de pagamento foram desativadas e não são mais utilizadas.

export async function createPaymentAction(data: any) {
    console.error("DEPRECATED: createPaymentAction has been moved to /api/create-payment");
    return { success: false, error: 'Função desativada. Use a rota de API /api/create-payment.' };
}

export async function checkPaymentStatusAction(saleId: string): Promise<{ status: string }> {
    console.error("DEPRECATED: checkPaymentStatusAction has been moved to /api/check-payment");
    return { status: 'error' };
}
