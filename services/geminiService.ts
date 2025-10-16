
import { GoogleGenAI, Type } from "@google/genai";
import type { WeatherData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const weatherSchema = {
  type: Type.OBJECT,
  properties: {
    city: { type: Type.STRING, description: "ชื่อเมืองที่พยากรณ์" },
    current: {
      type: Type.OBJECT,
      description: "สภาพอากาศปัจจุบัน",
      properties: {
        temperature: { type: Type.NUMBER, description: "อุณหภูมิปัจจุบัน (เซลเซียส)" },
        condition: { type: Type.STRING, description: "สภาพอากาศปัจจุบัน (เช่น 'แดดจัด', 'มีเมฆมาก') เป็นภาษาไทย" },
        high: { type: Type.NUMBER, description: "อุณหภูมิสูงสุดของวันนี้ (เซลเซียส)" },
        low: { type: Type.NUMBER, description: "อุณหภูมิต่ำสุดของวันนี้ (เซลเซียส)" },
        humidity: { type: Type.NUMBER, description: "ความชื้น (เปอร์เซ็นต์)" },
        windSpeed: { type: Type.NUMBER, description: "ความเร็วลม (กม./ชม.)" },
        feelsLike: { type: Type.NUMBER, description: "อุณหภูมิที่รู้สึกได้ (เซลเซียส)" },
      },
      required: ["temperature", "condition", "high", "low", "humidity", "windSpeed", "feelsLike"],
    },
    forecast: {
      type: Type.ARRAY,
      description: "พยากรณ์อากาศล่วงหน้า 10 วัน",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING, description: "วันของสัปดาห์ (เช่น 'จันทร์', 'อังคาร') เป็นภาษาไทย" },
          high: { type: Type.NUMBER, description: "อุณหภูมิสูงสุดที่พยากรณ์ (เซลเซียส)" },
          low: { type: Type.NUMBER, description: "อุณหภูมิต่ำสุดที่พยากรณ์ (เซลเซียส)" },
          condition: { type: Type.STRING, description: "สภาพอากาศที่พยากรณ์ (เช่น 'ฝนตก', 'แดดจัด') เป็นภาษาไทย" },
        },
        required: ["day", "high", "low", "condition"],
      },
    },
  },
  required: ["city", "current", "forecast"],
};

export const fetchWeatherData = async (city: string): Promise<WeatherData> => {
  try {
    const prompt = `สร้างข้อมูลพยากรณ์อากาศที่สมจริงล่วงหน้า 10 วันสำหรับเมือง: ${city}. รวมสภาพอากาศปัจจุบันและการพยากรณ์รายวัน. ชื่อวันในสัปดาห์และคำอธิบายสภาพอากาศต้องเป็นภาษาไทย. ตรวจสอบให้แน่ใจว่าการพยากรณ์มีข้อมูลสำหรับ 10 วัน`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: weatherSchema,
      },
    });

    const jsonText = response.text.trim();
    const weatherData = JSON.parse(jsonText) as WeatherData;

    if (weatherData.forecast.length < 10) {
        throw new Error("API did not return a 10-day forecast.");
    }
    
    return weatherData;

  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw new Error(`ไม่สามารถดึงข้อมูลสภาพอากาศสำหรับ ${city} ได้ กรุณาลองใหม่ในภายหลัง`);
  }
};
