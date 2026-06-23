import Papa from 'papaparse'
import { Store, Classification } from './types'

export async function loadStores(): Promise<Store[]> {
  try {
    const res = await fetch('/data/RUTERO%20M8650%20ANDREA%20(1).csv?t=' + Date.now())
    const text = await res.text()
    
    const { data } = Papa.parse(text, { header: true, skipEmptyLines: true, delimiter: ';' })
    
    return (data as any[])
      .filter(row => row['Latitud'] && row['Longitud'])
      .map((row, index) => {
        const rawSales = String(row[' Venta Mayo   '] || '');
        const cleanSales = rawSales.replace(/\$|\.| /g, '').trim();
        const salesVolume = parseInt(cleanSales, 10) || 0;

        let classification: Classification = 'Bronce';
        if (salesVolume >= 1000000) classification = 'Oro';
        else if (salesVolume >= 300000) classification = 'Plata';

        return {
          code: String(row['Cod. cli.'] || index),
          name: String(row['Nombre negocio'] || '').trim(),
          route: String(row['Dia Visita'] || '').trim(),
          address: String(row['Direcciones'] || '').trim(),
          neighborhood: String(row['Barrio'] || '').trim(),
          lng: parseFloat(row['Longitud'].replace(',', '.')),
          lat: parseFloat(row['Latitud'].replace(',', '.')),
          lastMonthSales: salesVolume,
          classification,
        }
      })
  } catch (error) {
    console.error("Error loading stores:", error)
    return []
  }
}
