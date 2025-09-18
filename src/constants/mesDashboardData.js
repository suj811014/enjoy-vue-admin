// src/constants/mesDashboardData.js

// 欄位	說明
// lineId	產線編號
// lineName	產線名稱
// status	運作狀態（Running / Idle / Error）
// uptime	運作時間百分比
// currentOrder	目前工單編號
// output	已生產數量
// defective	不良品數量
// lastUpdated	最近更新時間

export const mesDashboardData = [
  {
    lineId: "L001",
    lineName: "晶片產線 A",
    status: "Running",
    uptime: 95,
    currentOrder: "O12345",
    output: 1200,
    defective: 5,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L002",
    lineName: "晶片產線 B",
    status: "Idle",
    uptime: 88,
    currentOrder: "O12346",
    output: 900,
    defective: 10,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L003",
    lineName: "模組產線 C",
    status: "Error",
    uptime: 76,
    currentOrder: "O12347",
    output: 700,
    defective: 20,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L004",
    lineName: "模組產線 D",
    status: "Running",
    uptime: 92,
    currentOrder: "O12348",
    output: 1500,
    defective: 8,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L005",
    lineName: "組裝產線 E",
    status: "Running",
    uptime: 98,
    currentOrder: "O12349",
    output: 2000,
    defective: 2,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L006",
    lineName: "組裝產線 F",
    status: "Idle",
    uptime: 85,
    currentOrder: "O12350",
    output: 1100,
    defective: 6,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L007",
    lineName: "測試產線 G",
    status: "Running",
    uptime: 93,
    currentOrder: "O12351",
    output: 1300,
    defective: 3,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L008",
    lineName: "封裝產線 H",
    status: "Error",
    uptime: 72,
    currentOrder: "O12352",
    output: 600,
    defective: 15,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L009",
    lineName: "封裝產線 I",
    status: "Running",
    uptime: 72,
    currentOrder: "O12352",
    output: 600,
    defective: 15,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
  {
    lineId: "L010",
    lineName: "封裝產線 J",
    status: "Running",
    uptime: 72,
    currentOrder: "O12352",
    output: 600,
    defective: 15,
    lastUpdated: "2025-09-08T14:00:00Z",
  },
];

// 產量趨勢假資料
export const productionTrend = [
  // { date: "2025-09-01", L001: 200, L002: 180, L003: 150, L004: 300, L005: 250, L006: 196, L007: 201, L008: 204, L009: 178, L010: 198 },
  // { date: "2025-09-02", L001: 220, L002: 190, L003: 160, L004: 310, L005: 260, L006: 158, L007: 204, L008: 219, L009: 158, L010: 183 },
  // { date: "2025-09-03", L001: 210, L002: 200, L003: 170, L004: 320, L005: 270, L006: 194, L007: 206, L008: 221, L009: 198, L010: 195 },
  // { date: "2025-09-04", L001: 230, L002: 210, L003: 180, L004: 330, L005: 280, L006: 180, L007: 210, L008: 210, L009: 139, L010: 173 },
    { date: "2025-09-01", L001: 200, L002: 180, L003: 150 },
  { date: "2025-09-02", L001: 220, L002: 190, L003: 160 },
  { date: "2025-09-03", L001: 210, L002: 200, L003: 170 },
  { date: "2025-09-04", L001: 230, L002: 210, L003: 180 },
]