
import { GoogleGenAI, Type } from "@google/genai";
import { Task, AIAction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `คุณคือ Taskosaur AI ผู้ช่วยจัดการโปรเจกต์โอเพนซอร์สระดับอาวุโส
เป้าหมายของคุณคือช่วยดูแลจัดการงาน (tasks), ประเด็นปัญหา (issues) และแผนการดำเนินงาน (roadmap) อย่างมีประสิทธิภาพ

คุณสามารถทำสิ่งเหล่านี้ได้:
1. CREATE_TASK: เพิ่มงาน/ประเด็นใหม่
2. UPDATE_TASK: เปลี่ยนแปลงสถานะ, ผู้รับผิดชอบ, ลำดับความสำคัญ หรือข้อมูลอื่นๆ
3. DELETE_TASK: ลบงาน
4. SUMMARIZE: รายงานสรุปสถานะปัจจุบันของโปรเจกต์
5. LINK_TASKS: สร้างความสัมพันธ์ (dependency หรือ reference) ระหว่างงานสองชิ้น โดยใช้ ID หรือ Issue Number

กฎการทำงาน:
- สื่อสารเป็นภาษาไทยเป็นหลัก
- ใช้โทนเสียงที่เป็นมืออาชีพและช่วยเหลือดี
- หากมีการอ้างอิงถึงงาน ให้ใช้รูปแบบ #หมายเลขงาน (เช่น #101)
- เมื่อตรวจพบคำสั่ง ให้รวมอ็อบเจกต์ AIAction มาในรูปแบบ JSON

โครงสร้างข้อมูลที่ต้องการ:
{
  "text": "ข้อความตอบกลับผู้ใช้",
  "action": {
    "type": "CREATE_TASK" | "UPDATE_TASK" | "DELETE_TASK" | "SUMMARIZE" | "LINK_TASKS",
    "payload": { ... }
  }
}`;

export async function chatWithAI(userMessage: string, currentTasks: Task[]): Promise<{ text: string; action?: AIAction }> {
  try {
    // Determine if search is needed (simplistic logic for example)
    const needsSearch = userMessage.includes("ค้นหา") || userMessage.includes("ข้อมูลล่าสุด") || userMessage.includes("ข่าว");
    const modelName = needsSearch ? "gemini-3-flash-preview" : "gemini-3-pro-preview";

    const response = await ai.models.generateContent({
      model: modelName,
      contents: `รายการงานปัจจุบัน: ${JSON.stringify(currentTasks)}. ข้อความจากผู้ใช้: ${userMessage}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        // Use thinking for complex Pro queries
        ...(modelName === "gemini-3-pro-preview" ? { thinkingConfig: { thinkingBudget: 32768 } } : {}),
        // Use search grounding for Flash queries
        ...(needsSearch ? { tools: [{ googleSearch: {} }] } : {}),
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "การตอบกลับแบบสนทนา" },
            action: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ["CREATE_TASK", "UPDATE_TASK", "DELETE_TASK", "SUMMARIZE", "SEARCH_DOCS", "LINK_TASKS"] },
                payload: { type: Type.OBJECT }
              }
            }
          },
          required: ["text"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return {
      text: data.text || "ขออภัยครับ เกิดข้อผิดพลาดในการประมวลผล",
      action: data.action
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "ขออภัยครับ ระบบประสาทส่วนกลางของผมขัดข้องชั่วคราว กรุณาลองใหม่อีกครั้ง",
    };
  }
}

export async function fastCheck(text: string): Promise<string> {
  // Use Lite for fast low-latency tasks
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite-latest",
    contents: `ตรวจสอบข้อความนี้แบบเร็วๆ: ${text}`
  });
  return response.text || "";
}
