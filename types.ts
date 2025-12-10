
export interface Ingredient {
  name: string;
  active: boolean;
  price: number;
}

export type PromoCategory = 'envolturas' | 'proteinas' | 'rellenos';
export type AdicionalCategory = 'salsas' | 'otros';

export interface PromoData {
  envolturas: Ingredient[];
  proteinas: Ingredient[];
  rellenos: Ingredient[];
}

export interface AdicionalesData {
  salsas: Ingredient[];
  otros: Ingredient[];
}

export interface FullData {
  promo1: PromoData;
  promo2: PromoData;
  adicionales: AdicionalesData;
  preciosBase: { [key: string]: number };
  precioRepetidoPromo1: number;
  precioRollFritoAdicionalPromo1: number;
  precioPankoRepetidoPromo2: number;
  precioPolloRepetidoPromo2: number;
  precioPaltaRelleno: number;
  precioRollFritoAdicionalPromo2: number;
  precioSalsaExtra: number;
  promoPapasitoPrice: number;
  promoMotoMotoPrice: number;
  whatsappNumber: string;
}

export interface OrderConfig {
  Envoltura: string | null;
  Proteína: string | null;
  rellenos: string[];
}

export interface MakiConfig {
  rellenos: string[];
}

export interface CustomerData {
  nombre: string;
  direccion: string;
  pago: string;
}

export interface Order {
  promo: 1 | 2 | 3 | null;
  piezas: number;
  configs: OrderConfig[];
  papasitoMode: '3rolls' | '2makis' | null;
  rolls: OrderConfig[];
  makis: MakiConfig[];
  motoMotoRolls: OrderConfig[];
  customerData: CustomerData;
  salsas: { name: string; count: number }[];
  chopsticks: number;
  totalPrice: number;
}

export interface ExtraCharge {
  reason: string;
  amount: number;
}

export interface RowDetail {
    cost: number;
    reasons: string[];
}

export interface DataContextType {
  data: FullData;
  setData: React.Dispatch<React.SetStateAction<FullData>>;
  order: Order;
  setOrder: React.Dispatch<React.SetStateAction<Order>>;
  currentStep: number;
  goToNextStep: () => void;
  goToPrevStep: () => void;
  goToStep: (step: number) => void;
  getIngredientIcon: (name: string) => string;
  getIngredient: (name: string, promoKey: 'promo1' | 'promo2') => Ingredient | undefined;
  isOrderConfigFinished: boolean;
  isOrderReadyForSubmission: boolean;
  totalPrice: number;
  extraCharges: ExtraCharge[];
  rowDetails: RowDetail[];
}
