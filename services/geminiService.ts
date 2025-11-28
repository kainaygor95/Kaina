import { GoogleGenAI } from "@google/genai";
import { DashboardMetrics, Vehicle, Driver } from "../types";

const apiKey = process.env.API_KEY || '';
// Note: In a real production app, ensure API_KEY is handled securely. 
// For this demo, we assume it's available in the environment.

const ai = new GoogleGenAI({ apiKey });

export const analyzeFleetHealth = async (
  metrics: DashboardMetrics, 
  vehicles: Vehicle[], 
  drivers: Driver[]
): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Unable to generate analysis.";
  }

  const stoppedVehicles = vehicles.filter(v => v.status === 'Parado');
  const stoppedReasons = stoppedVehicles.map(v => `${v.plate}: ${v.stopJustification}`).join(', ');

  const prompt = `
    Você é um especialista em Gestão de Frotas para a empresa Base44.
    Analise os seguintes dados e forneça um resumo executivo curto (max 3 parágrafos) com insights e recomendações.
    
    Dados Gerais:
    - Taxa de Utilização da Frota: ${metrics.utilizationRate.toFixed(1)}%
    - Motoristas Ativos: ${metrics.activeDrivers}
    - Motoristas em Churn: ${metrics.churnDrivers}
    - Veículos Rodando: ${metrics.runningFleet}
    - Veículos Parados: ${metrics.stoppedFleet}
    
    Checklists:
    - Vencidos: ${metrics.checklistAlerts.expired} (Prioridade Crítica)
    - A Vencer: ${metrics.checklistAlerts.warning}
    
    Veículos Parados e Motivos:
    ${stoppedReasons}
    
    Foque em ações para aumentar a utilização e reduzir checklists vencidos.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar a análise.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Erro ao conectar com o assistente inteligente.";
  }
};