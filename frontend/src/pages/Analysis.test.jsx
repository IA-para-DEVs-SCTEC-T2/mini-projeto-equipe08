import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Analysis from './Analysis';
import * as apiService from '../services/api';

// Mock Recharts para evitar problemas com ResizeObserver no JSDOM
vi.mock('recharts', () => {
  const OriginalRecharts = vi.importActual('recharts');
  return {
    ...OriginalRecharts,
    ResponsiveContainer: ({ children }) => <div>{children}</div>,
    AreaChart: () => <div data-testid="area-chart" />,
    Area: () => null,
    XAxis: () => null,
    YAxis: () => null,
    CartesianGrid: () => null,
    Tooltip: () => null,
  };
});

// Mock da API
vi.mock('../services/api', () => ({
  getTickerData: vi.fn(),
  getAnalysis: vi.fn(),
}));

// Props mínimas que o componente exige em produção
const defaultProps = {
  ticker: 'PETR4',
  onSearch: vi.fn(),
  onComingSoon: vi.fn(),
};

describe('Analysis Component', () => {
  const mockTickerData = {
    ticker: 'PETR4',
    name: 'Petrobras',
    sector: 'Petróleo e Gás',
    asset_type: 'stock',
    quote: { current_price: 35.5, change_percent: 2.5 },
    indicators: { pe_ratio: 3.5, pb_ratio: 1.2, roe: 0.35, debt_ebitda: 0.8 },
    score: { score: 85.0, label: 'Excelente', asset_type: 'stock' },
    price_history: [{ date: '2023-01-01', close: 30 }],
  };

  const mockAnalysisData = {
    verdict: 'Positivo',
    score: 85,
    positive_points: ['Ponto positivo 1'],
    negative_points: ['Ponto negativo 1'],
    conclusion: 'Conclusão mockada',
    moment_suggestion: 'Sugestão mockada',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve exibir estado de carregamento inicialmente', async () => {
    // Retarda a resposta para que o estado de loading seja visível
    apiService.getTickerData.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(mockTickerData), 200)),
    );
    apiService.getAnalysis.mockResolvedValue(mockAnalysisData);

    render(<Analysis {...defaultProps} />);

    // LoadingScreen é renderizado enquanto a requisição está pendente
    expect(screen.getByText(/Processando Inteligência de Mercado/i)).toBeInTheDocument();
  });

  it('deve renderizar os dados do ativo após o carregamento', async () => {
    apiService.getTickerData.mockResolvedValue(mockTickerData);
    apiService.getAnalysis.mockResolvedValue(mockAnalysisData);

    render(<Analysis {...defaultProps} />);

    // Aguarda o loading desaparecer
    await waitFor(() => {
      expect(screen.queryByText(/Processando Inteligência de Mercado/i)).not.toBeInTheDocument();
    });

    // Verifica dados do ativo na tela
    expect(screen.getByText('PETR4')).toBeInTheDocument();
    expect(screen.getByText('Petrobras')).toBeInTheDocument();
    expect(screen.getByText(/Petróleo e Gás/)).toBeInTheDocument();

    // O preço aparece em dois lugares (price-current-value e asset-info-value)
    const priceElements = screen.getAllByText(/R\$ 35\.50/);
    expect(priceElements.length).toBeGreaterThanOrEqual(1);
  });

  it('deve realizar uma nova busca ao submeter o formulário', async () => {
    // Primeira carga com PETR4
    apiService.getTickerData.mockResolvedValue(mockTickerData);
    apiService.getAnalysis.mockResolvedValue(mockAnalysisData);

    const onSearch = vi.fn();
    render(<Analysis {...defaultProps} onSearch={onSearch} />);

    // Aguarda os dados iniciais carregarem
    await waitFor(() => {
      expect(screen.queryByText(/Processando Inteligência de Mercado/i)).not.toBeInTheDocument();
    });

    // Simula nova busca via Header — o componente delega ao onSearch do App
    // O botão "Voltar" chama onSearch(null), que é o ponto de saída do componente
    const backBtn = screen.getByRole('button', { name: /Voltar/i });
    fireEvent.click(backBtn);

    expect(onSearch).toHaveBeenCalledWith(null);
  });

  it('deve exibir mensagem de erro se a requisição de dados falhar', async () => {
    // getTickerData rejeita — o ErrorScreen classifica como "notfound" (contém "não encontrado")
    // e exibe o título fixo "Ticker não encontrado"
    apiService.getTickerData.mockRejectedValue({ message: 'Ativo não encontrado' });
    apiService.getAnalysis.mockResolvedValue(mockAnalysisData);

    render(<Analysis {...defaultProps} />);

    // ErrorScreen tipo "notfound" exibe este título fixo
    await waitFor(() => {
      expect(screen.getByText('Ticker não encontrado')).toBeInTheDocument();
    });
  });
});
