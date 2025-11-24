
import { Estate, DashboardMetrics, Tenant } from '../types';

export const LANDLORDS = [
  "Yemi Idowu",
  "Mr. Muyiwa Abiodun",
  "Mr. Seun Olufeko",
  "Ezebunwo Wigwe",
  "Edward Okonofua",
  "Matthias Osayi-Mennon",
  "SMHJ Investment Limited",
  "Alhaji Abuja",
  "Mr. Femi Osibajo",
  "STB Leasing Limited"
];

// Broad Categories for the Sidebar
export const PROPERTY_CATEGORIES = [
  "1 Bedroom",
  "2 Bedroom",
  "3 Bedroom",
  "4 Bedroom"
];

// Specific Options for adding/editing tenants
export const TENANT_FLAT_TYPES = [
  "1 Bedroom",
  "2 Bedroom",
  "2 Bedroom Basic",
  "2 Bedroom Maxi",
  "3 Bedroom",
  "4 Bedroom",
  "Standard Flat"
];

export const PROPERTY_TYPES = PROPERTY_CATEGORIES;

// Helper to create ID
const createId = (prefix: string, index: number) => `${prefix}-${index}-${Date.now()}`;

// --- DATE PARSING HELPER ---
// Converts "10 September 2025" OR "21/05/2025" to "2025-09-10"
const parseDate = (dateStr: string): string => {
  if (!dateStr) return "";
  
  // Handle DD/MM/YYYY format (e.g., 21/05/2025)
  if (dateStr.includes('/') && !dateStr.includes(' ')) {
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }

  // Handle "10 September 2025"
  const date = new Date(dateStr);
  if (!isNaN(date.getTime())) {
    // Adjust for timezone offset to ensure correct date
    const offset = date.getTimezoneOffset();
    const adjustedDate = new Date(date.getTime() - (offset*60*1000));
    return adjustedDate.toISOString().split('T')[0];
  }
  
  return dateStr; // Fallback
};

// Calculate days left
const calculateDaysLeft = (dueDateStr: string): number => {
  const today = new Date();
  const due = new Date(dueDateStr);
  const diffTime = due.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// --- MABEN PHASE 1 DATA (1 Bedroom Schedule) ---
const MABEN_PHASE_1_RAW = [
  { sn: 1, name: "Ms. Alheri Ayuba Danjuma", flat: "1A", block: "1", type: "1 Bedroom", start: "October 25, 2025", end: "October 24, 2026", due: 2500000, paid: 2300000 },
  { sn: 2, name: "Ms. Elizabeth M. Ogundipe", flat: "1H", block: "1", type: "1 Bedroom", start: "November 11, 2024", end: "November 10, 2025", due: 2500000, paid: 0 },
  { sn: 3, name: "Mrs. Temitope Oladipo", flat: "2A", block: "1", type: "1 Bedroom", start: "November 11, 2024", end: "November 10, 2025", due: 2500000, paid: 2000000 },
  { sn: 4, name: "Jack Emmanuel Amobi", flat: "2H", block: "1", type: "1 Bedroom", start: "November 11, 2024", end: "November 10, 2025", due: 2500000, paid: 0 },
  { sn: 5, name: "Ms. Kemi Babatunde", flat: "3A", block: "1", type: "1 Bedroom", start: "October 25, 2025", end: "October 24, 2026", due: 2500000, paid: 2500000 },
  { sn: 6, name: "Mr. Olumide Lawal", flat: "3H", block: "1", type: "1 Bedroom", start: "November 12, 2024", end: "November 11, 2025", due: 2500000, paid: 0 },
  { sn: 7, name: "Kehinde Yusuf Odunuga", flat: "4A", block: "1", type: "1 Bedroom", start: "October 25, 2024", end: "October 24, 2025", due: 2500000, paid: 0 },
  { sn: 8, name: "Leiba Love Solomon", flat: "4H", block: "1", type: "1 Bedroom", start: "January 3, 2025", end: "January 2, 2026", due: 2500000, paid: 0 },
  { sn: 9, name: "Circle Empire", flat: "1A", block: "2", type: "1 Bedroom", start: "October 15, 2024", end: "October 14, 2025", due: 2500000, paid: 0 },
  { sn: 10, name: "Chioma Ibekwe", flat: "1H", block: "2", type: "1 Bedroom", start: "October 15, 2025", end: "October 14, 2026", due: 2500000, paid: 1500000 },
  { sn: 11, name: "Ms. Vanessa O. Igbenabor", flat: "2A", block: "2", type: "1 Bedroom", start: "November 10, 2025", end: "November 10, 2026", due: 2500000, paid: 625000 },
  { sn: 12, name: "Musa Leroy", flat: "2H", block: "2", type: "1 Bedroom", start: "December 7, 2025", end: "December 7, 2026", due: 2500000, paid: 2500000 },
  { sn: 13, name: "Emmanuel Afamefuna Amamfa", flat: "3A", block: "2", type: "1 Bedroom", start: "October 15, 2025", end: "October 15, 2026", due: 2500000, paid: 2000000 },
  { sn: 14, name: "Blessing Udoh Friday", flat: "3H", block: "2", type: "1 Bedroom", start: "October 15, 2025", end: "October 14, 2026", due: 2500000, paid: 2000000 },
  { sn: 15, name: "Olumide Adewumi", flat: "4A", block: "2", type: "1 Bedroom", start: "October 15, 2025", end: "October 14, 2026", due: 2500000, paid: 2000000 },
  { sn: 16, name: "Fashanu Ayodeji Opeyemi", flat: "4H", block: "2", type: "1 Bedroom", start: "October 15, 2025", end: "October 14, 2026", due: 2500000, paid: 2500000 },
  { sn: 17, name: "Sese Ebisindou Stephanie", flat: "1A", block: "3", type: "1 Bedroom", start: "October 1, 2025", end: "September 30, 2026", due: 2500000, paid: 2500000 },
  { sn: 18, name: "Nofisat Olabisi Omooye", flat: "1H", block: "3", type: "1 Bedroom", start: "October 1, 2025", end: "September 30, 2026", due: 2500000, paid: 2000000 },
  { sn: 19, name: "Ms. Jane Chioma Anakwe", flat: "2A", block: "3", type: "1 Bedroom", start: "October 1, 2025", end: "September 30, 2026", due: 2500000, paid: 1700000 },
  { sn: 20, name: "Babajide Faboyinde", flat: "2H", block: "3", type: "1 Bedroom", start: "October 31, 2025", end: "October 30, 2026", due: 2500000, paid: 2500000 },
  { sn: 21, name: "Mr. Adegoke Adedara", flat: "3A", block: "3", type: "1 Bedroom", start: "October 1, 2025", end: "September 30, 2026", due: 2500000, paid: 2500000 },
  { sn: 22, name: "Abiodun Atilola", flat: "3H", block: "3", type: "1 Bedroom", start: "October 1, 2024", end: "September 30, 2025", due: 2500000, paid: 0 },
  { sn: 23, name: "Mr. Afarooq Fagbamila", flat: "4A", block: "3", type: "1 Bedroom", start: "October 1, 2025", end: "September 30, 2026", due: 2500000, paid: 2000000 },
  { sn: 24, name: "Segun Daini", flat: "4H", block: "3", type: "1 Bedroom", start: "October 1, 2024", end: "September 30, 2025", due: 2500000, paid: 0 }
];

// --- MABEN PHASE 1 (2-BEDROOM) DATA ---
const MABEN_PHASE_1_2BED_RAW = [
  { sn: 25, name: "Marves Omozupiah Iyinbor", landlord: "Alhaji Abuja", block: "3", flat: "1G", type: "2 Bedroom Maxi", start: "January 29, 2025", end: "January 28, 2027", due: 4200000, paid: 4200000 },
  { sn: 26, name: "Osuji Daniel Chigozie", landlord: "Alhaji Abuja", block: "3", flat: "1E", type: "2 Bedroom Basic", start: "January 29, 2025", end: "January 28, 2026", due: 3700000, paid: 0 },
  { sn: 27, name: "Obehi Christopher Iyinbor", landlord: "Alhaji Abuja", block: "1", flat: "3G", type: "2 Bedroom Maxi", start: "February 7, 2025", end: "February 6, 2027", due: 4200000, paid: 4200000 },
  { sn: 28, name: "Chioma Jennifer", landlord: "Alhaji Abuja", block: "3", flat: "1D", type: "2 Bedroom Basic", start: "February 11, 2025", end: "February 10, 2026", due: 3700000, paid: 0 },
  { sn: 29, name: "Amobi Emmanuel Jack", landlord: "Yemi Idowu", block: "1", flat: "1F", type: "2 Bedroom Maxi", start: "June 15, 2025", end: "June 14, 2026", due: 4200000, paid: 0 },
  { sn: 30, name: "Ms. Omolara R Balogun", landlord: "Yemi Idowu", block: "2", flat: "1C", type: "2 Bedroom Maxi", start: "June 25, 2025", end: "June 24, 2026", due: 4200000, paid: 0 },
  { sn: 31, name: "Ms. Abiola F. Olofa", landlord: "Yemi Idowu", block: "3", flat: "1C", type: "2 Bedroom Maxi", start: "April 13, 2025", end: "April 12, 2026", due: 4200000, paid: 0 }
];

// --- MABEN PHASE V RAW DATA (115 Tenants) ---
const MABEN_PHASE_5_RAW: any[] = [
  [1,"11","1A","2- BEDROOM MAXI","ADEOWOLE MUKAILA ODUTARASIN",4000000,4000000,"10 September 2025","09 September 2026","Mr. Muyiwa Abiodun"],
  [2,"11","1B","2- BEDROOM BASIC","ADEYEMO ADESHOLA",3500000,3500000,"09 October 2025","08 October 2026","Mr. Muyiwa Abiodun"],
  [3,"11","1D","2- BEDROOM BASIC","LONGINUS PROMISE NKIRUKA",3500000,3500000,"25 September 2025","24 September 2026","Mr. Muyiwa Abiodun"],
  [4,"11","1E","2- BEDROOM BASIC","AGOOLA YUSUF",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [5,"11","1F","2- BEDROOM BASIC","MICHAEL SHEDRACH AKUE",3500000,3500000,"25 September 2025","24 September 2026","Yemi Idowu"],
  [6,"11","1H","2- BEDROOM BASIC","NKECHI MERCY EMMANUEL",3500000,3500000,"19 September 2025","18 September 2026","Yemi Idowu"],
  [7,"11","2B","2- BEDROOM BASIC","AKINSUYA JOSHUA AKINYEMI",3500000,3500000,"10 September 2025","09 September 2026","Mr. Muyiwa Abiodun"],
  [8,"11","2C","2- BEDROOM BASIC","OLUSOLA OLASELE",3500000,3500000,"10 September 2025","09 September 2026","Mr. Muyiwa Abiodun"],
  [9,"11","2E","2- BEDROOM BASIC","GLORY NKOYENUM",3500000,3500000,"19 September 2025","18 September 2026","Yemi Idowu"],
  [10,"11","2F","2- BEDROOM BASIC","AWUJO JONAS IHEJIETO",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [11,"11","2H","2- BEDROOM BASIC","ADELAJU TAIWO",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [12,"11","3A","2- BEDROOM MAXI","AKINWANDE FOLORUNSHO",4000000,4000000,"19 September 2025","18 September 2026","Mr. Muyiwa Abiodun"],
  [13,"11","3B","2- BEDROOM BASIC","AGNES ODIMARHA",3500000,3500000,"10 September 2025","09 September 2026","Mr. Muyiwa Abiodun"],
  [14,"11","3C","2- BEDROOM BASIC","EMMANUEL EBOZOJIE",3500000,3500000,"19 September 2025","18 September 2026","Mr. Muyiwa Abiodun"],
  [15,"11","3D","2- BEDROOM BASIC","OLUWABUNMI MICHAEL BABAWANDE",3500000,3500000,"09 October 2025","08 October 2026","Mr. Muyiwa Abiodun"],
  [16,"11","3E","2- BEDROOM BASIC","EBUKA ANTHONY NWIKE",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [17,"11","3F","2- BEDROOM BASIC","TOLA SHITTA",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [18,"11","3H","2- BEDROOM BASIC","MUTIU OYEWUSI OJO",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [19,"11","4B","2- BEDROOM BASIC","SEANTEL BONIFACE",3500000,3500000,"10 September 2025","09 September 2026","Mr. Muyiwa Abiodun"],
  [20,"11","4C","2- BEDROOM BASIC","GLORY NDUESO EKERE",3500000,3500000,"22 September 2025","21 September 2026","Mr. Muyiwa Abiodun"],
  [21,"11","4D","2- BEDROOM BASIC","CHIOMA PEACE AGBO",3500000,3500000,"09 October 2025","08 October 2026","Mr. Muyiwa Abiodun"],
  [22,"11","4E","2- BEDROOM BASIC","GODFREY JOSEPH EBIMOBOWEI",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [23,"11","4F","2- BEDROOM BASIC","IBEZIMAKOR CHISIMDI DIVINE",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [24,"11","4H","2- BEDROOM BASIC","ANYAOHA SANDRA",3500000,3500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [25,"12","1B","2- BEDROOM BASIC","ADESHIYAN ELIZABETH OLOLADE",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [26,"12","1C","2- BEDROOM BASIC","MALIK OGIE USMAN",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [27,"12","1D","2- BEDROOM BASIC","OLADUSO ABASS MUYIWA",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [28,"12","1E","2- BEDROOM BASIC","OGUNSANYA MOSHOOD OWONIYI",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [29,"12","1F","2- BEDROOM BASIC","SIMISOLA GBENLE",3500000,3500000,"30 September 2025","29 September 2026","Yemi Idowu"],
  [30,"12","1H","2- BEDROOM BASIC","CHIBUZOR EMMANUEL ONUORAH",3500000,3500000,"25 September 2025","24 September 2026","Yemi Idowu"],
  [31,"12","2B","2- BEDROOM BASIC","OKOLIE EMEKA ANSLEM",3500000,3500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [32,"12","2C","2- BEDROOM BASIC","OFOEGBU PETER CHIBUEZE",3500000,3500000,"30 September 2025","29 September 2026","Yemi Idowu"],
  [33,"12","2D","2- BEDROOM BASIC","ONUCHE MARY",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [34,"12","2E","2- BEDROOM BASIC","BANJO SIMISOLA OLABISI",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [35,"12","2F","2- BEDROOM BASIC","CHIZOBA IJEOMA ANYASIE",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [36,"12","2H","2- BEDROOM BASIC","BASSEY NDUEHE MFON",3500000,3500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [37,"12","3B","2- BEDROOM BASIC","JEFFREY OBAISIAGBON",3500000,3500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [38,"12","3C","2- BEDROOM BASIC","UMEANYIKA CHUKWUEBUKA",3500000,3500000,"06 October 2025","05 October 2026","Yemi Idowu"],
  [39,"12","3D","2- BEDROOM BASIC","OKUBANJO OLUBOLAJIMI",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [40,"12","3E","2- BEDROOM BASIC","CHRISTIAN OSEMWEGIE",3500000,3500000,"25 September 2025","24 September 2026","Yemi Idowu"],
  [41,"12","3F","2- BEDROOM BASIC","OFOEGBU PETER CHIBUEZE",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [42,"12","3G","2- BEDROOM MAXI","BABALOLA BOLANLE OLUCHI",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [43,"12","3H","2- BEDROOM BASIC","OLUCHUKWU BENJAMIN ANAZIA",3500000,3500000,"19 September 2025","18 September 2026","Yemi Idowu"],
  [44,"12","4A","2- BEDROOM MAXI","ADEMOLA ABISAYO PAUL",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [45,"12","4B","2- BEDROOM BASIC","IBELEMA FINISIDI OBOMANU",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [46,"12","4C","2- BEDROOM BASIC","IKELEGBE PRISCILLA OGHENEFEJIRO",3500000,3500000,"06 October 2025","05 October 2026","Yemi Idowu"],
  [47,"12","4D","2- BEDROOM BASIC","ABDULKADIRI ABMIBOLA ESTHER",3500000,3500000,"19 September 2025","18 September 2026","Yemi Idowu"],
  [48,"12","4E","2- BEDROOM BASIC","AJIDAHUN IBUKUNOLUWA",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [49,"12","4F","2- BEDROOM BASIC","PETER MERCY GRACE",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [50,"12","4G","2- BEDROOM MAXI","ADEWALE OLOLADE JAMES",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [51,"12","4H","2- BEDROOM BASIC","ANN UMEOZO",3500000,3500000,"19 September 2025","18 September 2026","Yemi Idowu"],
  [52,"13","1A","1 BEDROOM","JOSEPH ANSELM",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [53,"13","1B","2 BEDROOM MAXI","ALABI ADEDEJI",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [54,"13","1C","2 BEDROOM MAXI","OWOEYE OLUWASEGUN JOSEPH",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [55,"13","1D","2 BEDROOM BASIC","SANUSI HAMID OLAYIWOLA",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [56,"13","1E","2 BEDROOM BASIC","WINTORIA EMPIRE/NDUNESEOKWU ANTHONY",3500000,3500000,"30 September 2025","29 September 2026","Yemi Idowu"],
  [57,"13","1F","2 BEDROOM MAXI","OLUWOLE DARMOLA EBENEZER",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [58,"13","1G","2 BEDROOM MAXI","OMORUAN EMMANUEL",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [59,"13","1H","1 BEDROOM","ATANDA OLADIPUPO",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [60,"13","1ST FLOOR 2A","1 BEDROOM","SEGUN ADEDIRAN",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [61,"13","1ST FLOOR 2B","2 BEDROOM MAXI","STEVE AKHUETIEMEN",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [62,"13","1ST FLOOR 2C","2 BEDROOM MAXI","UKET DENNIS UBI",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [63,"13","1ST FLOOR 2D","2 BEDROOM BASIC","ADEOYE TEMITOPE SUNDAY",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [64,"13","1ST FLOOR 2E","2 BEDROOM BASIC","BOBBY OSAHON OGBEBOR",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [65,"13","1ST FLOOR 2F","2 BEDROOM MAXI","CANICE NCHEDOCHUKWU OBI",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [66,"13","1ST FLOOR 2G","2 BEDROOM MAXI","OLATUNJI BAJOWA",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [67,"13","1ST FLOOR 2H","1 BEDROOM","SANDRA OSUNWE",2500000,2500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [68,"13","2ND FLOOR 3A","1 BEDROOM","OBI CHIDERA SHALOM",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [69,"13","2ND FLOOR 3B","2 BEDROOM MAXI","IGHO PETERS MARBEL",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [70,"13","2ND FLOOR 3C","2 BEDROOM MAXI","OBASUYI FRANCISCA ITOHAN",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [71,"13","2ND FLOOR 3D","2 BEDROOM BASIC","SANYAOLU OLAMILEKAN",3500000,3500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [72,"13","2ND FLOOR 3E","2 BEDROOM BASIC","LAWAL SOFIAT MOSEBOLATAN",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [73,"13","2ND FLOOR 3F","2 BEDROOM MAXI","MORDI KEVIN EBUKA",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [74,"13","2ND FLOOR 3G","2 BEDROOM MAXI","AKHIGBEMEN PAMELA",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [75,"13","2ND FLOOR 3H","1 BEDROOM","ALABI TAIWO",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [76,"13","3RD FLOOR 4A","1 BEDROOM","FRANK OBINNA",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [77,"13","3RD FLOOR 4B","2 BEDROOM MAXI","EMEKAME ABASI ETOP",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [78,"13","3RD FLOOR 4C","2 BEDROOM MAXI","AYOOLA MICHAEL FOLORUNSHO",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [79,"13","3RD FLOOR 4D","2 BEDROOM BASIC","CHIBUIKE SOLOMON CHIMEREMEZE",3500000,3500000,"22 September 2025","21 September 2026","Yemi Idowu"],
  [80,"13","3RD FLOOR 4E","2 BEDROOM BASIC","OFOEGBU PETER CHIBUEZE",3500000,3500000,"25 September 2025","24 September 2026","Yemi Idowu"],
  [81,"13","3RD FLOOR 4F","2 BEDROOM MAXI","OYEBANJI OLUWASEYI STEPHEN",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [82,"13","3RD FLOOR 4G","2 BEDROOM MAXI","NAOMI NDUBUEZE",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [83,"13","3RD FLOOR 4H","1 BEDROOM","DIVINE CHIMAMANDA WEGWU",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [84,"14","GROUND FLOOR 1A","1 BEDROOM","YEKINNI MURITALA",2500000,2500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [85,"14","GROUND FLOOR 1B","2 BEDROOM MAXI","AMUCHE SHEDRACK SIMON",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [86,"14","GROUND FLOOR 1C","2 BEDROOM MAXI","PRECIOUS UWOGHIREN",4000000,4000000,"06 October 2025","05 October 2026","Yemi Idowu"],
  [87,"14","GROUND FLOOR 1D","2 BEDROOM BASIC","AGBABIAKA TIJANI BABATUNDE",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [88,"14","GROUND FLOOR 1E","2 BEDROOM BASIC","UANGBAOJE UYI NOAHSON",3500000,3500000,"29 September 2025","28 September 2026","Yemi Idowu"],
  [89,"14","GROUND FLOOR 1F","2 BEDROOM MAXI","DOSUMU EBUNOLUWA",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [90,"14","GROUND FLOOR 1G","2 BEDROOM MAXI","AKONANI DUBEM PRECIOUS",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [91,"14","GROUND FLOOR 1H","1 BEDROOM","YEKINNI MURITALA",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [92,"14","1ST FLOOR 2A","1 BEDROOM","AMAKA (OSUNWE)",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [93,"14","1ST FLOOR 2B","2 BEDROOM MAXI","SOLOMON EKUNKE OKPE",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [94,"14","1ST FLOOR 2C","2 BEDROOM MAXI","FADUMO MOSUNMOLA OLUWATOSIN",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [95,"14","1ST FLOOR 2D","2 BEDROOM BASIC","AGBOLAHAN MODUPE",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [96,"14","1ST FLOOR 2E","2 BEDROOM BASIC","OLUWAGBENGA OGUNLANA",3500000,3500000,"06 October 2025","05 October 2026","Yemi Idowu"],
  [97,"14","1ST FLOOR 2F","2 BEDROOM MAXI","YEKINNI MURITALA",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [98,"14","1ST FLOOR 2G","2 BEDROOM MAXI","EZIHE DAVID CHIDUBEM",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [99,"14","1ST FLOOR 2H","1 BEDROOM","YEKINNI MURITALA",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [100,"14","2ND FLOOR 3A","1 BEDROOM","STEVEN OLALEKAN",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [101,"14","2ND FLOOR 3B","2 BEDROOM MAXI","MR. AND MRS. OLUWASEYE KUPOLUYI",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [102,"14","2ND FLOOR 3C","2 BEDROOM MAXI","COLLINS-OGBUO NNEKA",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [103,"14","2ND FLOOR 3D","2 BEDROOM BASIC","DORATHY SYLVESTER",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [104,"14","2ND FLOOR 3E","2 BEDROOM BASIC","ASG GLOBAL RESOURCES",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [105,"14","2ND FLOOR 3F","2 BEDROOM MAXI","DAVE NDUKA NWOKEDI",4000000,4000000,"22 September 2025","21 September 2027","Yemi Idowu"],
  [106,"14","2ND FLOOR 3G","2 BEDROOM MAXI","ASG GLOBAL RESOURCES",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [107,"14","2ND FLOOR 3H","1 BEDROOM","LASISI AMINAT OLAWUNMI",2500000,2500000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [108,"14","3RD FLOOR 4A","1 BEDROOM","ADEYINKA JONATHAN OLOLADE",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [109,"14","3RD FLOOR 4B","2 BEDROOM MAXI","NURENI ABDULHAMEED OLUWATIMILEYIN",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [110,"14","3RD FLOOR 4C","2 BEDROOM MAXI","DOM ANYANWU CHINENYE PAMELA",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [111,"14","3RD FLOOR 4D","2 BEDROOM BASIC","ODIRHI AKPOYOHMA",3500000,3500000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [112,"14","3RD FLOOR 4E","2 BEDROOM BASIC","DANIEL OREOLUWA ADEBOYEJO",3500000,3500000,"15 September 2025","14 September 2026","Yemi Idowu"],
  [113,"14","3RD FLOOR 4F","2 BEDROOM MAXI","OKOTETE OGHARAMADO BLESSING",4000000,4000000,"10 September 2025","09 September 2026","Yemi Idowu"],
  [114,"14","3RD FLOOR 4G","2 BEDROOM MAXI","PAUL OBIANYO",4000000,4000000,"07 September 2025","06 September 2026","Yemi Idowu"],
  [115,"14","3RD FLOOR 4H","1 BEDROOM","LASISI OLAMIDE DANIEL",2500000,2500000,"07 September 2025","06 September 2026","Yemi Idowu"],
];

// --- NOVABASE RAW DATA (80 Tenants) ---
const NOVABASE_RAW: any[] = [
  [1,"DONALD MOYOSIOLUWA DA-SILVA","1","A","2 Bedrooms","21/05/2025","20/05/2026",6000000,6000000],
  [2,"FASHANU AYODEJI","1","B","2 Bedrooms","21/05/2025","20/05/2026",6000000,6000000],
  [3,"NSE ETEYEN OBOHO","1","C","2 Bedrooms","25/05/2025","24/05/2026",6000000,6000000],
  [4,"AKODU AYOMIDE SHARON","1","D","2 Bedrooms","24/05/2025","23/05/2026",6000000,6000000],
  [5,"ADETUNJI TEJUOSHO (AYODEJI OPEYEMI)","1","E","1 Bedroom","25/05/2025","24/05/2026",3000000,3000000],
  [6,"OLAOSEBIKAN JEREMIAH (COURT YARD FARMS LIMITED)","1","F","2 Bedrooms","27/05/2024","26/05/2025",6000000,6000000],
  [7,"OLAOSEBIKAN JEREMIAH (COURT YARD FARMS LIMITED)","1","G","2 Bedrooms","27/05/2025","26/05/2026",6000000,6000000],
  [8,"EMMANUEL OGBE IRIOGBE","1","H","2 Bedrooms","24/10/2025","23/10/2026",6000000,6000000],
  [9,"ODDIHI UCHE","1","I","2 Bedrooms","21/05/2025","20/05/2026",6000000,6000000],
  [10,"ODDIHI UCHE","1","J","1 Bedroom","22/05/2025","21/05/2026",3000000,3000000],
  [11,"NNAMDI NNAMA ABODEMORADA LTD","1","K","2 Bedrooms","30/06/2025","29/06/2026",6000000,6000000],
  [12,"GEORGE CHIWENDU PEACE","1","L","2 Bedrooms","31/08/2025","30/08/2026",6000000,3000000],
  [13,"AZUBUIKE EMMANUEL","1","M","2 Bedrooms","15/07/2025","14/07/2026",6000000,6000000],
  [14,"FEMI JAMES","1","N","2 Bedrooms","21/05/2025","20/05/2026",6000000,6000000],
  [15,"MRS. FOLASHADE JOHNSON","1","O","1 Bedroom","27/08/2025","26/08/2026",3000000,3000000],
  [16,"AKINWUNMI ESO","1","P","2 Bedrooms","25/05/2024","24/05/2025",6000000,6000000],
  [17,"EZEJA ODUM BLESSING","1","Q","2 Bedrooms","21/09/2025","20/09/2026",6000000,6000000],
  [18,"KOLADE SURAKAT/KIMMEL SOLUTION","1","R","2 Bedrooms","01/06/2025","31/05/2026",6000000,6000000],
  [19,"KOLADE SURAKAT/KIMMEL SOLUTION","1","S","2 Bedrooms","01/06/2025","31/05/2026",6000000,5000000],
  [20,"KOLADE SURAKAT/KIMMEL SOLUTION","1","T","1 Bedroom","01/06/2025","31/05/2026",3000000,2000000],
  [21,"ADEGOKE ELIJAH ADEGBAMI","2","A","2 Bedrooms","31/05/2025","30/05/2026",6000000,6000000],
  [22,"ADEGOKE ELIJAH ADEGBAMI","2","B","2 Bedrooms","31/05/2025","30/05/2026",6000000,6000000],
  [23,"UGOCHUKWU IFEANACHO UGORJI","2","C","2 Bedrooms","22/05/2025","21/05/2026",6000000,6000000],
  [24,"HUGBO OGHENERUME","2","D","2 Bedrooms","31/05/2025","30/05/2026",6000000,6000000],
  [25,"IFENACHO CHIJIOKE","2","E","1 Bedroom","10/06/2025","09/06/2026",3000000,3000000],
  [26,"CHIJIOKE IFEANACHO","2","F","2 Bedrooms","29/05/2025","28/05/2026",6000000,6000000],
  [27,"MR. EBUKA FRANCIS AKARAKA","2","G","2 Bedrooms","20/07/2025","19/07/2026",6000000,6000000],
  [28,"UGOCHUKWU IFEANACHO UGORJI","2","H","2 Bedrooms","22/05/2025","21/05/2026",6000000,6000000],
  [29,"MR. ANAYO OPARA GODSWILL","2","I","2 Bedrooms","29/05/2025","28/05/2026",6000000,6000000],
  [30,"LOVETH NKECHI AMEH","2","J","1 Bedroom","23/06/2025","22/06/2026",3000000,3000000],
  [31,"OLUWBANKOLA FALADE (PRIME PENTHOUSE)","2","K","2 Bedrooms","25/05/2025","24/05/2026",6000000,6000000],
  [32,"CHUKWUKA CLETUS MBACHU","2","L","2 Bedrooms","17/06/2025","16/06/2026",6000000,6000000],
  [33,"OLUWASEUN SEGUN OTI","2","M","2 Bedrooms","28/05/2025","27/05/2026",6000000,6000000],
  [34,"KINGSLEY BATURE","2","N","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [35,"LOVETH NKECHI AMEH","2","O","1 Bedroom","25/06/2025","24/06/2026",3000000,3000000],
  [36,"PETER OKEKE","2","P","2 Bedrooms","25/05/2025","24/05/2026",6000000,6000000],
  [37,"PETER OKEKE","2","Q","2 Bedrooms","27/05/2025","26/05/2026",6000000,6000000],
  [38,"MR. DANIEL SUNDAY KPANAKI","2","R","2 Bedrooms","04/07/2025","03/07/2026",6000000,6000000],
  [39,"MR PROSPER KING","2","S","2 Bedrooms","23/07/2025","22/07/2026",6000000,6000000],
  [40,"EZECHUKWU JANA ASSUZU","2","T","1 Bedroom","25/05/2025","24/05/2026",3000000,3000000],
  [41,"LOVETH NKECHI","3","A","2 Bedrooms","03/06/2025","02/06/2026",6000000,6000000],
  [42,"AYOTOMIDE FALOMO","3","B","2 Bedrooms","29/05/2025","28/05/2026",6000000,6000000],
  [43,"NSE OBOHO","3","C","2 Bedrooms","01/06/2025","31/05/2026",6000000,6000000],
  [44,"MOMODU COVENANT","3","D","2 Bedrooms","16/10/2025","15/07/2026",6000000,6000000],
  [45,"MR. LANRE AKINMUSIRE","3","E","1 Bedroom","28/05/2025","27/05/2026",3000000,3000000],
  [46,"DAVE NDUKA NWOKEDI","3","F","2 Bedrooms","06/07/2025","05/07/2026",8000000,8000000],
  [47,"MOMODU COVENANT","3","G","2 Bedrooms","16/10/2025","30/09/2026",6000000,6000000],
  [48,"OLUFEMI ADEWOLE","3","H","2 Bedrooms","01/06/2025","31/05/2026",191,6000000,6000000],
  [49,"NSE OBOHO","3","I","2 Bedrooms","07/06/2025","06/06/2026",197,6000000,6000000],
  [50,"MS. LOVETH NKECHI AMEH","3","J","1 Bedroom","26/07/2025","25/07/2026",3000000,3000000],
  [51,"AZUBUIKE EMMANUEL","3","K","2 Bedrooms","26/05/2025","25/05/2026",6000000,6000000],
  [52,"MS. SAIDI-RAJI JESSICA","3","L","2 Bedrooms","21/08/2025","20/08/2026",6000000,6000000],
  [53,"PETER OBELE ABUE (CORAFRICA)","3","M","2 Bedrooms","20/07/2024","19/07/2025",6000000,0],
  [54,"AL-HASSAN DAUDA TIJANI","3","N","2 Bedrooms","26/05/2025","25/05/2026",6000000,6000000],
  [55,"EFOSA JOHN OSUNHON","3","O","1 Bedroom","22/06/2025","21/06/2026",3000000,3000000],
  [56,"AL-HASSAN DAUDA TIJANI","3","P","2 Bedrooms","26/05/2025","25/05/2026",6000000,6000000],
  [57,"TAIWO TOPE","3","Q","2 Bedrooms","26/05/2025","25/05/2026",6000000,6000000],
  [58,"ALIAH IGNATIUS ALIAH","3","R","2 Bedrooms","22/05/2025","21/05/2026",6000000,6000000],
  [59,"ALIAH IGNATIUS ALIAH","3","S","2 Bedrooms","22/05/2025","21/05/2026",6000000,6000000],
  [60,"EBA MERCY UKEH","3","T","1 Bedroom","10/06/2025","09/06/2026",3000000,3000000],
  [61,"ODUM HYACIENT OKECHWUKWU","4","A","2 Bedrooms","19/06/2025","18/06/2026",6000000,6000000],
  [62,"MR. ANAYO OKPARA GODSWILL","4","B","2 Bedrooms","01/07/2025","30/06/2026",6000000,6000000],
  [63,"NWOBIARA KALU/AMAKE MIKE-NWOKE","4","C","2 Bedrooms","11/06/2025","10/06/2026",6000000,6000000],
  [64,"OLATOMISIN FALOMO","4","D","2 Bedrooms","14/06/2025","13/06/2026",6000000,6000000],
  [65,"OLAMIDE ADETAYO","4","E","1 Bedroom","28/05/2025","27/05/2026",3000000,3000000],
  [66,"KELVIN EBHOJIE","4","F","2 Bedrooms","09/06/2025","08/06/2026",6000000,6000000],
  [67,"ONOSE ASOTIE-ENAHOLO","4","G","2 Bedrooms","06/07/2025","05/07/2026",6000000,6000000],
  [68,"NNAMDI NNAMA ABODEMORADA LTD","4","H","2 Bedrooms","30/06/2025","29/06/2026",6000000,6000000],
  [69,"CHAZZ MBADIWE","4","I","2 Bedrooms","04/06/2025","03/06/2026",6000000,6000000],
  [70,"EZECHUKWU JANA","4","J","1 Bedroom","15/06/2025","14/06/2026",3000000,3000000],
  [71,"FASHANU AYODEJI OPEYEMI","4","K","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [72,"ADEBISI MICHEAL OLUFEMI","4","L","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [73,"FASHANU AYODEJI OPEYEMI","4","M","2 Bedrooms","28/08/2025","27/08/2026",6000000,6000000],
  [74,"SABRINA UMUHOZA","4","N","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [75,"FASHANU AYODEJI OPEYEMI","4","O","1 Bedroom","08/06/2025","07/06/2026",3000000,3000000],
  [76,"TAIWO SHEKONI VANTAGGIO LTD","4","P","2 Bedrooms","09/06/2025","08/06/2026",6000000,6000000],
  [77,"EBA MERCY UKEH","4","Q","2 Bedrooms","10/06/2025","09/06/2026",6000000,6000000],
  [78,"ADESHOLA ADESANYA","4","R","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [79,"ADESHOLA ADESANYA","4","S","2 Bedrooms","08/06/2025","07/06/2026",6000000,6000000],
  [80,"CHIDI EKWE GODWIN","4","T","1 Bedroom","12/06/2025","11/06/2026",3000000,3000000]
];

// --- ALPERTON RAW DATA ---
const ALPERTON_RAW = [
  { sn: 1, name: "EJOH ANDREW", landlord: "Mr. Seun Olufeko", block: "11", flat: "B", start: "15/09/2025", end: "14/09/2026", due: 6500000, paid: 6500000 },
  { sn: 2, name: "AYODELE OYEDE", landlord: "Mr. Femi Osibajo", block: "17", flat: "A", start: "05/08/2025", end: "05/08/2026", due: 6500000, paid: 6500000 },
  { sn: 3, name: "SHENBOTE CHARLES ADEWUNMI", landlord: "Mr. Femi Osibajo", block: "17", flat: "B", start: "24/02/2025", end: "23/02/2026", due: 6500000, paid: 6500000 },
  { sn: 4, name: "OVORO MILLICENT USMAN", landlord: "Ezebunwo Wigwe", block: "22", flat: "A", start: "14/11/2024", end: "13/11/2025", due: 6500000, paid: 0 },
  { sn: 5, name: "YUSSUF OLAMILEKAN MOJEED", landlord: "Ezebunwo Wigwe", block: "22", flat: "B", start: "01/02/2025", end: "31/01/2026", due: 6500000, paid: 6500000 },
  { sn: 6, name: "ABIODUN ATILOLA", landlord: "Mr. Muyiwa Abiodun", block: "25", flat: "A", start: "11/09/2025", end: "10/09/2026", due: 6500000, paid: 6500000 },
];

export const fetchEstates = async (): Promise<Estate[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ESTATES);
    }, 300);
  });
};

// Process Maben Phase 1 Tenants
const mabenPhase1Tenants: Tenant[] = [
  // Phase 1 (1 Bedroom)
  ...MABEN_PHASE_1_RAW.map(t => {
    const startDate = parseDate(t.start);
    const dueDate = parseDate(t.end);
    const daysLeft = calculateDaysLeft(dueDate);
    const outstanding = t.due - t.paid;
    return {
      id: createId('maben-p1', t.sn),
      serialNumber: t.sn,
      name: t.name,
      landlord: "Yemi Idowu",
      email: "",
      phoneNumber: "",
      flatType: t.type,
      block: t.block,
      flatNumber: t.flat,
      tenor: "1 Year",
      phase: "Phase 1 - 1 Bedroom",
      rentExpected: t.due,
      rentPaid: t.paid,
      outstandingBalance: outstanding,
      rentStartDate: startDate,
      rentDueDate: dueDate,
      lastPaymentDate: startDate,
      daysLeft: daysLeft,
      status: daysLeft < 0 ? 'Overdue' : 'Active',
      paymentHistory: []
    } as Tenant;
  }),
  // Phase 1 (2 Bedroom)
  ...MABEN_PHASE_1_2BED_RAW.map(t => {
    const startDate = parseDate(t.start);
    const dueDate = parseDate(t.end);
    const daysLeft = calculateDaysLeft(dueDate);
    const outstanding = t.due - t.paid;
    return {
      id: createId('maben-p1-2bed', t.sn),
      serialNumber: t.sn,
      name: t.name,
      landlord: t.landlord,
      email: "",
      phoneNumber: "",
      flatType: t.type,
      block: t.block,
      flatNumber: t.flat,
      tenor: "1 Year",
      phase: "Phase 1 - 2 Bedroom",
      rentExpected: t.due,
      rentPaid: t.paid,
      outstandingBalance: outstanding,
      rentStartDate: startDate,
      rentDueDate: dueDate,
      lastPaymentDate: startDate,
      daysLeft: daysLeft,
      status: daysLeft < 0 ? 'Overdue' : 'Active',
      paymentHistory: []
    } as Tenant;
  })
];

// Process Maben Phase 5 Tenants
const mabenPhase5Tenants: Tenant[] = MABEN_PHASE_5_RAW.map((row) => {
    const [sn, block, flat, typeRaw, name, due, paid, startRaw, endRaw, landlord] = row;
    const startDate = parseDate(startRaw);
    const dueDate = parseDate(endRaw);
    const daysLeft = calculateDaysLeft(dueDate);
    const outstanding = due - paid;
    
    // Clean up type string "2- BEDROOM MAXI" -> "2 Bedroom Maxi"
    let cleanType = typeRaw.replace("2- ", "2 ").replace("2-", "2 ").replace("1 BEDROOM", "1 Bedroom");
    if(cleanType.toUpperCase().includes("MAXI")) cleanType = "2 Bedroom Maxi";
    else if(cleanType.toUpperCase().includes("BASIC")) cleanType = "2 Bedroom Basic";
    else if(cleanType.toUpperCase() === "1 BEDROOM" || cleanType === "1 Bedroom") cleanType = "1 Bedroom";

    // Determine specific phase based on type
    let specificPhase = "Phase 5";
    if (cleanType === "1 Bedroom") specificPhase = "Phase 5 - 1 Bedroom";
    else if (cleanType === "2 Bedroom Basic") specificPhase = "Phase 5 - 2 Bedroom Basic";
    else if (cleanType === "2 Bedroom Maxi") specificPhase = "Phase 5 - 2 Bedroom Maxi";

    return {
      id: createId('maben-p5', sn),
      serialNumber: sn,
      name: name,
      landlord: landlord,
      email: "",
      phoneNumber: "",
      flatType: cleanType,
      block: block,
      flatNumber: flat,
      tenor: "1 Year",
      phase: specificPhase,
      rentExpected: due,
      rentPaid: paid,
      outstandingBalance: outstanding,
      rentStartDate: startDate,
      rentDueDate: dueDate,
      lastPaymentDate: startDate,
      daysLeft: daysLeft,
      status: daysLeft < 0 ? 'Overdue' : 'Active',
      paymentHistory: []
    } as Tenant;
});

// Process Novabase Tenants
const novabaseTenants: Tenant[] = NOVABASE_RAW.map(row => {
  const [sn, name, block, flat, typeRaw, startRaw, endRaw, due, paid] = row;
  const startDate = parseDate(startRaw);
  const dueDate = parseDate(endRaw);
  const daysLeft = calculateDaysLeft(dueDate);
  const outstanding = due - paid;
  
  // Normalize Type
  let cleanType = typeRaw;
  if(cleanType.toLowerCase().includes("2 bedrooms") || cleanType.toLowerCase().includes("2-bedrooms")) cleanType = "2 Bedroom";
  else if(cleanType.toLowerCase().includes("1 bedroom") || cleanType.toLowerCase().includes("1-bedroom")) cleanType = "1 Bedroom";

  // Segment Phases by Bedroom Type
  let specificPhase = "Nova Cluster";
  if (cleanType === "1 Bedroom") specificPhase = "Nova Cluster - 1 Bedroom";
  else if (cleanType === "2 Bedroom") specificPhase = "Nova Cluster - 2 Bedroom";

  return {
    id: createId('nova', sn),
    serialNumber: sn,
    name: name,
    landlord: "Yemi Idowu",
    email: "",
    phoneNumber: "",
    flatType: cleanType,
    block: block,
    flatNumber: flat,
    tenor: "1 Year",
    phase: specificPhase,
    rentExpected: due,
    rentPaid: paid,
    outstandingBalance: outstanding,
    rentStartDate: startDate,
    rentDueDate: dueDate,
    lastPaymentDate: startDate,
    daysLeft: daysLeft,
    status: daysLeft < 0 ? 'Overdue' : 'Active',
    paymentHistory: []
  } as Tenant;
});

// Process Alperton Tenants
const alpertonTenants: Tenant[] = ALPERTON_RAW.map(t => {
  const startDate = parseDate(t.start);
  const dueDate = parseDate(t.end);
  const daysLeft = calculateDaysLeft(dueDate);
  const outstanding = t.due - t.paid;
  
  return {
    id: createId('alperton', t.sn),
    serialNumber: t.sn,
    name: t.name,
    landlord: t.landlord,
    email: "",
    phoneNumber: "",
    flatType: "Standard Flat", // Defaulting as PDF didn't specify
    block: t.block,
    flatNumber: t.flat,
    tenor: "1 Year",
    phase: "Phase 1",
    rentExpected: t.due,
    rentPaid: t.paid,
    outstandingBalance: outstanding,
    rentStartDate: startDate,
    rentDueDate: dueDate,
    lastPaymentDate: startDate,
    daysLeft: daysLeft,
    status: daysLeft < 0 ? 'Overdue' : 'Active',
    paymentHistory: []
  } as Tenant;
});

// Calculate Totals for Estates
const calcTotals = (tenants: Tenant[]) => {
  const expected = tenants.reduce((acc, t) => acc + t.rentExpected, 0);
  const actual = tenants.reduce((acc, t) => acc + t.rentPaid, 0);
  return {
    totalExpected: expected,
    totalActual: actual,
    totalOutstanding: expected - actual,
    occupancyRate: tenants.length > 0 ? 98 : 0
  };
};

const mabenPhase1Totals = calcTotals(mabenPhase1Tenants);
const mabenPhase5Totals = calcTotals(mabenPhase5Tenants);
const novabaseTotals = calcTotals(novabaseTenants);
const alpertonTotals = calcTotals(alpertonTenants);

// --- EXPORTED MOCK DATA ---
export const MOCK_ESTATES: Estate[] = [
  {
    id: 'est-1',
    name: 'Maben Flats Estate Phase 1',
    imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1000&auto=format&fit=crop',
    manager: 'Mr. Johnson',
    tenants: mabenPhase1Tenants,
    ...mabenPhase1Totals,
    phases: [
        "Phase 1 - 1 Bedroom",
        "Phase 1 - 2 Bedroom"
    ],
  },
  {
    id: 'est-2',
    name: 'Novabase Estate',
    imageUrl: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?q=80&w=1000&auto=format&fit=crop',
    manager: 'Mrs. Peters',
    tenants: novabaseTenants,
    ...novabaseTotals,
    phases: [
      "Nova Cluster - 1 Bedroom", 
      "Nova Cluster - 2 Bedroom"
    ],
  },
  // Empty Placeholders for other estates
  {
    id: 'est-3',
    name: 'Pullman Apartments',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    manager: 'Mr. David',
    tenants: [],
    totalExpected: 0,
    totalActual: 0,
    totalOutstanding: 0,
    occupancyRate: 0,
    phases: ["Phase 1"],
  },
  {
    id: 'est-4',
    name: 'Maben Flat Estate Phase 5',
    imageUrl: 'https://pixabay.com/get/g68b57986c8cff1a94a72a1a280c2014c80ea1bc18d81c7a96aa541cc2789474799ba5c4fb77640ace194ed1919fec3d5cd85200946886db39d6a4674fc0e27340cf7bc91193e60e18e3d4eae3530c252_1280.jpg?attachment=',
    manager: 'Mr. Johnson',
    tenants: mabenPhase5Tenants,
    ...mabenPhase5Totals,
    phases: [
        "Phase 5 - 1 Bedroom",
        "Phase 5 - 2 Bedroom Basic",
        "Phase 5 - 2 Bedroom Maxi"
    ],
  },
  {
    id: 'est-5',
    name: 'Keffi Suites',
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1000',
    manager: 'Ms. Sarah',
    tenants: [],
    totalExpected: 0,
    totalActual: 0,
    totalOutstanding: 0,
    occupancyRate: 0,
    phases: [],
  },
  {
    id: 'est-6',
    name: 'Alperton Residence',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000',
    manager: 'Mr. James',
    tenants: alpertonTenants,
    ...alpertonTotals,
    phases: ["Phase 1"],
  },
  {
    id: 'est-7',
    name: 'Western Foreshore',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    manager: 'Mrs. Igwe',
    tenants: [],
    totalExpected: 0,
    totalActual: 0,
    totalOutstanding: 0,
    occupancyRate: 0,
    phases: [],
  }
];

export const generateMockTenants = (estates: Estate[]): Estate[] => {
  return estates; 
};

export const calculateMetrics = (estates: Estate[]): DashboardMetrics => {
  const totalProperties = estates.reduce((acc, estate) => acc + estate.tenants.length, 0);
  const totalExpectedRent = estates.reduce((acc, estate) => acc + estate.totalExpected, 0);
  const totalRentPaid = estates.reduce((acc, estate) => acc + estate.totalActual, 0);
  const totalOutstanding = estates.reduce((acc, estate) => acc + estate.totalOutstanding, 0);

  return {
    totalProperties,
    totalExpectedRent,
    totalRentPaid,
    totalOutstanding
  };
};
