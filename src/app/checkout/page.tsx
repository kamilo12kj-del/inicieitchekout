
'use client';
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { products } from '@/lib/products';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Toaster, toast } from 'sonner';
import { Loader2, Copy, CheckCircle, ShieldCheck, Check } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';

const CheckoutReviewsSection = lazy(() => import('@/components/checkout/reviews-section'));
const CheckoutInfoSection = lazy(() => import('@/components/checkout/info-section'));

// Declaração da interface window para o TypeScript
declare global {
  interface Window {
    ttq?: any;
  }
}

const identificationObject = z.object({
  phone: z.string().min(10, 'Telefone inválido.'),
  name: z.string().min(3, 'Nome completo é obrigatório.'),
  cpf: z.string().min(11, 'CPF/CNPJ inválido.'),
});

const shippingSchema = z.object({
  cep: z.string().min(8, 'CEP inválido.'),
  street: z.string().min(3, 'Rua é obrigatória.'),
  number: z.string().min(1, 'Número é obrigatório.'),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, 'Bairro é obrigatório.'),
  city: z.string().min(2, 'Cidade é obrigatória.'),
  state: z.string().min(2, 'Estado é obrigatório.'),
});

const checkoutObject = identificationObject.merge(shippingSchema);

const checkoutSchema = checkoutObject.extend({
    email: z.string().email('E-mail inválido.').optional(),
    noEmail: z.boolean().optional(),
}).refine(data => {
  if (data.noEmail) {
    return true;
  }
  return data.email && z.string().email().safeParse(data.email).success;
}, {
  message: "E-mail é obrigatório e válido se a opção 'Não tenho e-mail' não estiver marcada.",
  path: ["email"],
});

const Stepper = ({ currentStep }: { currentStep: number }) => {
    const steps = ['Identificação', 'Entrega', 'Pagamento'];
    return (
        <div className="flex justify-center items-center mb-8">
            <div className="flex items-center w-full max-w-md">
                {steps.map((step, index) => (
                    <React.Fragment key={step}>
                        <div className="flex items-center gap-2">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${currentStep >= index + 1 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                {currentStep > index + 1 ? <Check size={16} /> : index + 1}
                            </div>
                            <span className={`font-medium text-sm ${currentStep >= index + 1 ? 'text-orange-600' : 'text-gray-500'}`}>{step}</span>
                        </div>
                        {index < steps.length - 1 && <div className="flex-1 h-px bg-gray-200 mx-4"></div>}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};


function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState<{ qrCodeUrl: string; qrCodeText: string; saleId: string } | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [step, setStep] = useState(1);

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      noEmail: false,
      phone: '',
      name: '',
      cpf: '',
      cep: '',
      street: '',
      number: '',
      neighborhood: '',
      city: '',
      state: '',
    },
  });

  useEffect(() => {
    const productId = searchParams.get('productId');
    const foundProduct = productId
      ? products.find(p => p.id === productId)
      : products.find(p => p.slug === 'special-offer');

    if (foundProduct) {
      setProduct(foundProduct as Product);
      if (window.ttq) {
        window.ttq.track('ViewContent', {
          content_id: foundProduct.id,
          content_type: 'product',
          quantity: 1,
          price: foundProduct.price,
          value: foundProduct.price,
          currency: 'BRL',
        });
      }
    } else {
        toast.error("Produto da oferta especial não encontrado.");
    }
  }, [searchParams]);

  const cepValue = form.watch('cep');

  useEffect(() => {
    const fetchAddress = async (cep: string) => {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          form.setValue('street', data.logradouro);
          form.setValue('neighborhood', data.bairro);
          form.setValue('city', data.localidade);
          form.setValue('state', data.uf);
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error);
      }
    };
    if (cepValue && cepValue.replace(/\D/g, '').length === 8) {
      fetchAddress(cepValue.replace(/\D/g, ''));
    }
  }, [cepValue, form]);

  useEffect(() => {
    if (!paymentInfo?.saleId || paymentConfirmed) return;

    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/check-payment?saleId=${paymentInfo.saleId}`);
        const data = await response.json();
        if (response.ok && data.status === 'paid') {
          setPaymentConfirmed(true);
          clearInterval(interval);
          router.push('/obrigado');
        }
      } catch (error) {
        console.error("Erro ao verificar status do pagamento:", error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [paymentInfo, paymentConfirmed, router]);
  
  const handleNextStep = async () => {
      const isValid = await form.trigger(['email', 'noEmail', 'phone', 'name', 'cpf']);
      if(isValid) {
          setStep(2);
      }
  }

  async function onSubmit(values: z.infer<typeof checkoutSchema>) {
    if (!product) return;
    setIsLoading(true);

    if (window.ttq) {
      window.ttq.track('InitiateCheckout', {
        content_id: product.id,
        content_type: 'product',
        quantity: 1,
        price: product.price,
        value: product.price,
        currency: 'BRL',
      });
    }

    try {
      const response = await fetch('/api/create-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...values,
          amount: product.price,
          productId: product.id,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Falha ao criar o pagamento.');
      }

      setPaymentInfo({
        qrCodeUrl: result.pix_qr_code,
        qrCodeText: result.pix_copy_paste,
        saleId: result.id,
      });
      setStep(3);

    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro ao gerar o PIX. Tente novamente.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = () => {
    if(!paymentInfo) return;
    navigator.clipboard.writeText(paymentInfo.qrCodeText);
    setIsCopied(true);
    toast.success('Código PIX copiado!');
    setTimeout(() => setIsCopied(false), 3000);
  };
  
  const renderIdentificationStep = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Identificação</h2>
        <div className="space-y-4">
            <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>E-mail</FormLabel><FormControl><Input {...field} placeholder="email@email.com" className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField
                control={form.control}
                name="noEmail"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                        <FormLabel>Não tenho e-mail</FormLabel>
                    </div>
                    </FormItem>
                )}
            />
             <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem><FormLabel>Telefone</FormLabel><FormControl><Input {...field} placeholder="(99) 99999-9999" className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Nome completo</FormLabel><FormControl><Input {...field} placeholder="Nome e Sobrenome" className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="cpf" render={({ field }) => (
                <FormItem><FormLabel>CPF/CNPJ</FormLabel><FormControl><Input {...field} placeholder="123.456.789-12" className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
        </div>
         <div className="mt-6 bg-gray-50 p-4 rounded-md border border-gray-200">
            <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Usamos seus dados de forma 100% segura para garantir a sua satisfação;</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Enviar o seu comprovante de compra e pagamento;</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Ativar a sua garantia de devolução caso não fique satisfeito;</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Acompanhar o andamento do seu pedido;</li>
            </ul>
        </div>
        <Button onClick={handleNextStep} className="w-full bg-orange-600 hover:bg-orange-700 mt-6 h-12 text-lg">
            IR PARA A ENTREGA
        </Button>
    </div>
  );

  const renderShippingStep = () => (
     <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Endereço de Entrega</h2>
        <div className="space-y-4">
             <FormField control={form.control} name="cep" render={({ field }) => (
                <FormItem><FormLabel>CEP</FormLabel><FormControl><Input {...field} placeholder="00000-000" className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="street" render={({ field }) => (
                <FormItem><FormLabel>Rua</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="number" render={({ field }) => (
                <FormItem><FormLabel>Número</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="complement" render={({ field }) => (
                <FormItem><FormLabel>Complemento (Opcional)</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="neighborhood" render={({ field }) => (
                <FormItem><FormLabel>Bairro</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
             <FormField control={form.control} name="city" render={({ field }) => (
                <FormItem><FormLabel>Cidade</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="state" render={({ field }) => (
                <FormItem><FormLabel>Estado</FormLabel><FormControl><Input {...field} className="bg-gray-100" /></FormControl><FormMessage /></FormItem>
            )}/>
        </div>
        <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 mt-6 h-12 text-lg" disabled={isLoading}>
            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Gerando PIX...</> : 'IR PARA O PAGAMENTO'}
        </Button>
         <Button variant="link" onClick={() => setStep(1)} className="w-full mt-2 text-orange-600">Voltar</Button>
    </div>
  );

  const SectionsFallback = () => <div className="h-96 w-full animate-pulse bg-gray-100 rounded-lg mt-16" />;

  if (!product) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (step === 3 && paymentInfo) {
      return (
        <div className="bg-white p-8 rounded-lg shadow-sm max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">Finalize seu Pagamento</h1>
            <p className="text-gray-600 mb-6 text-center">Escaneie o QR Code ou copie o código para pagar.</p>
            
            <Image src={paymentInfo.qrCodeUrl} alt="PIX QR Code" width={256} height={256} className="mx-auto mb-6" />
            
            <div className="bg-gray-100 rounded-md p-4 mb-6">
              <textarea
                readOnly
                className="w-full bg-transparent text-sm text-gray-800 p-2 border-none resize-none break-all"
                rows={3}
                value={paymentInfo.qrCodeText}
              />
               <Button onClick={handleCopy} className="w-full mt-2 bg-orange-500 hover:bg-orange-600">
                {isCopied ? <><CheckCircle className="mr-2 h-4 w-4" /> Copiado!</> : <><Copy className="mr-2 h-4 w-4" /> Copiar Código</>}
              </Button>
            </div>

            <div className="text-sm text-gray-500 flex items-center justify-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Aguardando confirmação do pagamento...
            </div>
        </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Toaster richColors />
      <div className="bg-white pt-4 pb-2">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp1E24ME4Z06IpVYOoGte6d0Bj7QZQrwZfOQ&s"
          alt="Britânia Logo"
          width={240}
          height={83}
          className="mx-auto object-contain"
          priority
        />
      </div>
      <header className="bg-orange-500 text-white text-center p-2 text-sm">
        Queima de estoque da Black Friday • Garantia de 30 dias • Código de rastreio enviado em até 48 horas • Pagamento via Pix com 5% OFF • Preencha os dados abaixo para concluir.
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="text-center bg-green-50 text-green-700 p-2 rounded-lg mb-6 flex items-center justify-center gap-2 font-semibold">
          <ShieldCheck size={16}/> PAGAMENTO 100% SEGURO
        </div>
        
        <Stepper currentStep={step} />

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <FormProvider {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                {step === 1 && renderIdentificationStep()}
                {step === 2 && renderShippingStep()}
              </form>
            </FormProvider>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Seu carrinho</h2>
              <div className="flex items-start space-x-4">
                <Image src={product.imageUrl} alt={product.name} width={64} height={64} className="rounded-md border" />
                <div>
                  <h3 className="font-medium text-sm">{product.name}</h3>
                  <p className="text-xs text-gray-500">Últimas unidades</p>
                </div>
              </div>
              <div className="border-t my-4"></div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span>Subtotal (1x)</span>
                    <span>{formatCurrency(product.price)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Frete</span>
                    <span className="font-medium text-green-600">Grátis</span>
                </div>
              </div>
               <div className="border-t my-4"></div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatCurrency(product.price)}</span>
              </div>
               <div className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <CheckCircle size={12} />
                    <span>Ambiente seguro</span>
                </div>
            </div>
          </div>
        </div>

        <Suspense fallback={<SectionsFallback />}>
          <CheckoutReviewsSection />
        </Suspense>

        <Suspense fallback={<SectionsFallback />}>
          <CheckoutInfoSection />
        </Suspense>

      </main>
      <footer className="text-center py-6 text-xs text-gray-500 border-t mt-12">
        &copy; {new Date().getFullYear()} EletroPrime - Todos os direitos reservados.
      </footer>
    </div>
  );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <CheckoutForm />
        </Suspense>
    )
}
