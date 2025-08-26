import type { Transaction, Category, Account, SavingsGoal } from './types';
import {
  Landmark,
  PiggyBank,
  Receipt,
  Salad,
  Car,
  Home,
  Briefcase,
  Gift,
  Coins,
  ArrowRightLeft,
} from 'lucide-react';

export const categories: Category[] = [
  { id: 'cat1', name: 'Salario', type: 'income', icon: Briefcase },
  { id: 'cat2', name: 'Inversiones', type: 'income', icon: Landmark },
  { id: 'cat3', name: 'Regalos Recibidos', type: 'income', icon: Gift },
  { id: 'cat4', name: 'Comida y Cena', type: 'expense', icon: Salad },
  { id: 'cat5', name: 'Transporte', type: 'expense', icon: Car },
  { id: 'cat6', name: 'Vivienda', type: 'expense', icon: Home },
  { id: 'cat7', name: 'Facturas y Servicios', type: 'expense', icon: Receipt },
  { id: 'cat8', name: 'Otros Ingresos', type: 'income', icon: Coins },
  { id: 'cat9', name: 'Otros Gastos', type: 'expense', icon: ArrowRightLeft },
];

export const accounts: Account[] = [
  { id: 'acc1', name: 'Cuenta Bancaria Principal', type: 'Bank' },
  { id: 'acc2', name: 'Cuenta de Ahorros', type: 'Bank' },
  { id: 'acc3', name: 'Tarjeta de Crédito', type: 'Card' },
  { id: 'acc4', name: 'Efectivo', type: 'Cash' },
];

export const transactions: Transaction[] = [
  { id: 'trx1', date: '2024-07-01', description: 'Salario Mensual', amount: 5000, type: 'income', category: 'Salario', account: 'Cuenta Bancaria Principal' },
  { id: 'trx2', date: '2024-07-02', description: 'Supermercado', amount: 150, type: 'expense', category: 'Comida y Cena', account: 'Tarjeta de Crédito' },
  { id: 'trx3', date: '2024-07-03', description: 'Gasolina', amount: 40, type: 'expense', category: 'Transporte', account: 'Tarjeta de Crédito' },
  { id: 'trx4', date: '2024-07-05', description: 'Pago de Alquiler', amount: 1200, type: 'expense', category: 'Vivienda', account: 'Cuenta Bancaria Principal' },
  { id: 'trx5', date: '2024-07-05', description: 'Factura de Electricidad', amount: 75, type: 'expense', category: 'Facturas y Servicios', account: 'Cuenta Bancaria Principal' },
  { id: 'trx6', date: '2024-07-10', description: 'Cena con amigos', amount: 60, type: 'expense', category: 'Comida y Cena', account: 'Tarjeta de Crédito' },
  { id: 'trx7', date: '2024-07-15', description: 'Dividendo de Acciones', amount: 200, type: 'income', category: 'Inversiones', account: 'Cuenta de Ahorros' },
  { id: 'trx8', date: '2024-07-18', description: 'Cafetería', amount: 5, type: 'expense', category: 'Comida y Cena', account: 'Efectivo' },
  { id: 'trx9', date: '2024-07-20', description: 'Transporte Público', amount: 25, type: 'expense', category: 'Transporte', account: 'Efectivo' },
  { id: 'trx10', date: '2024-07-22', description: 'Regalo de Cumpleaños', amount: 50, type: 'income', category: 'Regalos Recibidos', account: 'Efectivo' },
  { id: 'trx11', date: '2024-07-25', description: 'Factura de Internet', amount: 60, type: 'expense', category: 'Facturas y Servicios', account: 'Cuenta Bancaria Principal' },
  { id: 'trx12', date: '2024-07-28', description: 'Almuerzo en el trabajo', amount: 15, type: 'expense', category: 'Comida y Cena', account: 'Tarjeta de Crédito' },
];

export const evolutionData = [
  { month: 'Ene', income: 4000, expenses: 2400 },
  { month: 'Feb', income: 3000, expenses: 2210 },
  { month: 'Mar', income: 5000, expenses: 2290 },
  { month: 'Abr', income: 4780, expenses: 2000 },
  { month: 'May', income: 5890, expenses: 2181 },
  { month: 'Jun', income: 4390, expenses: 2500 },
  { month: 'Jul', income: 5490, expenses: 2100 },
];

export const savingsGoals: SavingsGoal[] = [
    { id: 'goal1', month: 'Julio 2024', monthlyIncome: 5250, goalPercentage: 20, goalAmount: 1050, actualSaved: 800, status: 'pending' },
    { id: 'goal2', month: 'Junio 2024', monthlyIncome: 5000, goalPercentage: 20, goalAmount: 1000, actualSaved: 1100, status: 'achieved' },
    { id: 'goal3', month: 'Mayo 2024', monthlyIncome: 5000, goalPercentage: 15, goalAmount: 750, actualSaved: 750, status: 'achieved' },
    { id: 'goal4', month: 'Abril 2024', monthlyIncome: 4800, goalPercentage: 20, goalAmount: 960, actualSaved: 800, status: 'missed' },
    { id: 'goal5', month: 'Marzo 2024', monthlyIncome: 4800, goalPercentage: 15, goalAmount: 720, actualSaved: 850, status: 'achieved' },
];
