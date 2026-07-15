<p align="center">
  <img src="docs/logo.svg" alt="นรา Code" width="640"/>
</p>

<p align="center">
  <a href="./README_en.md">English</a>
  &nbsp;·&nbsp;
  <a href="./README_zh-CN.md">简体中文</a>
  &nbsp;·&nbsp;
  <a href="./README_ja.md">日本語</a>
  &nbsp;·&nbsp;
  <strong>ภาษาไทย</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square&color=3b82f6&labelColor=161b22" alt="License: MIT"/></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-≥18-green.svg?style=flat-square&color=3fb950&labelColor=161b22&logo=nodedotjs&logoColor=white" alt="Node.js"/></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.5-blue.svg?style=flat-square&color=3178c6&labelColor=161b22&logo=typescript&logoColor=white" alt="TypeScript"/></a>
  <a href="https://github.com/raaaaap/nara-code/stargazers"><img src="https://img.shields.io/github/stars/raaaaap/nara-code.svg?style=flat-square&color=dbab09&labelColor=161b22&logo=github&logoColor=white" alt="GitHub stars"/></a>
</p>

<br/>

<h3 align="center">ผู้ช่วยเขียนโค้ด AI บนเทอร์มินัลภาษาไทย</h3>
<p align="center">สร้างด้วย TypeScript และ Ink — คู่เขียนโค้ด AI ในเทอร์มินัลของคุณ</p>

<br/>

## ภาพรวม

**นรา Code (Nara Code)** เป็นผู้ช่วยเขียนโค้ด AI บนเทอร์มินัล ที่ใช้ภาษาไทยเป็นหลัก สร้างด้วย TypeScript และ [Ink](https://github.com/vadimdemedes/ink) (React สำหรับเทอร์มินัล) มี REPL แบบโต้ตอบที่คุณสามารถเขียนโค้ด รันคำสั่ง ค้นหาไฟล์ และจัดการงานผ่านการสนทนาภาษาธรรมชาติ

นรา Code เป็น Fork ที่ปรับเป็นภาษาไทยของ [Mimo Code](https://github.com/raaaaap/mimo-code) โดยเปลี่ยนภาษาเริ่มต้นและอินเทอร์เฟซทั้งหมดเป็นภาษาไทย พร้อมเพิ่มระบบ Prompt และการแปลภาษาไทยอย่างสมบูรณ์

## คุณสมบัติ

### 🛠️ เครื่องมือในตัว 33+ ชนิด

| เครื่องมือ | รายละเอียด | พร้อมกัน |
|-----------|-----------|:--------:|
| **Bash** | รันคำสั่ง Shell พร้อมป้องกัน timeout | ✅ |
| **PowerShell** | รัน PowerShell บน Windows พร้อมป้องกันคำสั่งอันตราย | ✅ |
| **FileRead** | อ่านไฟล์ พร้อมระบุบรรทัดและ offset | ✅ |
| **FileWrite** | สร้างหรือเขียนทับไฟล์ สร้างไดเรกทอรีอัตโนมัติ | — |
| **FileEdit** | แก้ไขสตริงอย่างแม่นยำ ตรวจสอบความไม่ซ้ำ | — |
| **Glob** | ค้นหาไฟล์ตาม pattern (สูงสุด 200 ผลลัพธ์) | ✅ |
| **Grep** | ค้นหาเนื้อหาในไฟล์ด้วย ripgrep | ✅ |
| **WebFetch** | ดึงและแยกเนื้อหาจาก URL | ✅ |
| **WebSearch** | ค้นหาเว็บผ่าน DuckDuckGo | ✅ |
| และอื่น ๆ อีกมากมาย | ดูเพิ่มเติมด้วย /help | |

### 🎨 ความสามารถภาษาไทย

- **ภาษาเริ่มต้น: ภาษาไทย** — ทุกอินเทอร์เฟซ ข้อความ และคำแนะนำเป็นภาษาไทย
- **System Prompt ภาษาไทย** — AI ผู้ช่วยจะตอบและเขียนโค้ดเป็นภาษาไทย
- **รองรับหลายภาษา** — สลับระหว่าง ไทย, อังกฤษ, จีน, ญี่ปุ่น ด้วย /language
- **REPL แบบโต้ตอบ** — พิมพ์เป็นภาษาไทยได้ทันที
- **แผนผังและความคืบหน้า** — แสดงสถานะเป็นภาษาไทย

## 🚀 เริ่มต้นใช้งาน

### ความต้องการ

- **Node.js** ≥ 18
- **npm** หรือ **yarn**

### ติดตั้ง

```bash
git clone https://github.com/raaaaap/nara-code.git
cd nara-code
npm install
npm link          # ลงทะเบียนคำสั่ง nara ทั่วโลก
```

### กำหนดค่า

**วิธี A: ตัวแปรสภาพแวดล้อม**

```bash
export NARA_API_KEY=sk-api-key-your-here
export NARA_BASE_URL=https://api.example.com/v1
```

**วิธี B: ไฟล์กำหนดค่า**

สร้าง `~/.nara/settings.json`:

```json
{
  "model": "nara-v2.5",
  "apiKey": "sk-api-key-your-here",
  "baseUrl": "https://api.example.com/v1"
}
```

### รัน

```bash
# ใช้คำสั่ง nara
nara

# พร้อมเลือกธีม
nara --theme nara-dark --model nara-v2.5

# โหมดพัฒนา
npm run dev
```

## 📖 วิธีใช้

### คำสั่งในตัว (46 คำสั่ง)

| คำสั่ง | คำย่อ | รายละเอียด |
|--------|------|-----------|
| `/help` | | แสดงคำสั่งทั้งหมดตามหมวดหมู่ |
| `/clear` | | ล้างหน้าจอ |
| `/compact` | | บีบอัดประวัติการสนทนา |
| `/config` | | แสดงหรือตั้งค่ากำหนด |
| `/commit` | `/ci` | staging การเปลี่ยนแปลงทั้งหมดและ commit |
| `/language` | `/lang`, `/locale` | แสดงหรือเปลี่ยนภาษา (th, en, zh-CN, ja) |
| `/theme` | `/t` | แสดงหรือเปลี่ยนธีมสี |
| `/model` | `/m` | แสดงหรือเปลี่ยนโมเดล |
| `/buddy` | | ตั้งค่าสหาย AI |
| `/memory` | | ดูหรือแก้ไขความจำถาวร |
| `/plan` | | เข้าสู่โหมดวางแผน |
| `/stats` | | แสดงสถิติเซสชัน |
| `/session` | | จัดการเซสชัน |
| `/tasks` | | จัดการงาน |
| `/help` แสดงคำสั่งทั้งหมด 46 คำสั่ง | |

## 🏗️ สถาปัตยกรรม

```
src/
├── entrypoints/       # จุดเข้า CLI (cli.tsx, init.ts, mcp.ts)
├── main.tsx           # การตั้งค่า Commander CLI
├── query.ts           # ลูปหลักของ Agent (async generator)
├── QueryEngine.ts     # จัดการวงจรชีวิตการสนทนา
├── context.ts         # รวบรวมบริบทระบบ (git, cwd, date)
├── constants/         # System prompts (รองรับทุกภาษา)
├── screens/           # หน้าจอ REPL (React/Ink)
├── components/        # ส่วนประกอบ UI
├── tools/             # เครื่องมือในตัว 33 ชนิด
├── commands/          # คำสั่ง 46 คำสั่ง (รองรับ i18n)
├── services/          # บริการต่าง ๆ (API, tools, permissions, MCP)
├── state/             # จัดการสถานะแอป
├── session/           # จัดเก็บเซสชัน
├── utils/
│   ├── i18n.ts        # รองรับ 4 ภาษา (th, en, zh-CN, ja)
│   └── themes.ts      # 5 ธีมในตัว
└── buddy/             # สหาย Nara (ASCII art)
```

## ⚙️ กำหนดค่า

### ตัวแปรสภาพแวดล้อม

| ตัวแปร | รายละเอียด |
|--------|-----------|
| `NARA_API_KEY` | API Key (`sk-` หรือ `tp-`) |
| `NARA_BASE_URL` | Base URL API |
| `OPENAI_API_KEY` | OpenAI API Key (ทางเลือก) |

## 🧪 ทดสอบ

```bash
# รันการทดสอบทั้งหมด
npm test

# ตรวจสอบชนิดข้อมูล
npm run typecheck
```

## 🤝 ร่วมพัฒนา

ยินดีต้อนรับการร่วมพัฒนา! สามารถ Fork และส่ง Pull Request ได้

1. **Fork** repository
2. **สร้าง** branch: `git checkout -b feature/amazing-feature`
3. **Commit** การเปลี่ยนแปลง: `git commit -m 'feat: add amazing feature'`
4. **Push** ไปยัง branch: `git push origin feature/amazing-feature`
5. **เปิด** Pull Request

## 📄 สัญญาอนุญาต

โครงการนี้อยู่ภายใต้สัญญาอนุญาต MIT — ดูรายละเอียดใน [LICENSE](LICENSE)

---

<div align="center">

**สร้างด้วยใจเพื่อนักพัฒนาไทย ❤️**

</div>
