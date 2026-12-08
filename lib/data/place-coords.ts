/**
 * Approximate coordinates [lat, lon] for route stops. Used only to judge
 * whether a hop between two stops is a drive or a flight/train — never shown.
 */
export const placeCoords: Record<string, [number, number]> = {
  Delhi: [28.61, 77.21], Agra: [27.18, 78.01], Jaipur: [26.91, 75.79], Jodhpur: [26.24, 73.02],
  Udaipur: [24.58, 73.71], Jaisalmer: [26.91, 70.92], Pushkar: [26.49, 74.55], Ajmer: [26.45, 74.64],
  Ranthambore: [26.02, 76.5], Bikaner: [28.02, 73.31], "Mount Abu": [24.59, 72.71], Ranakpur: [25.12, 73.47],
  Mandawa: [28.06, 75.15], Chittorgarh: [24.88, 74.62], Lucknow: [26.85, 80.95],
  Haridwar: [29.95, 78.16], Rishikesh: [30.09, 78.27], Dehradun: [30.32, 78.03], Mussoorie: [30.46, 78.07],
  Dhanaulti: [30.43, 78.24], Barkot: [30.81, 78.21], Yamunotri: [31.01, 78.46], Uttarkashi: [30.73, 78.44],
  Gangotri: [30.99, 78.94], Guptkashi: [30.52, 79.08], Kedarnath: [30.73, 79.07], Badrinath: [30.74, 79.49],
  Mana: [30.77, 79.5], Joshimath: [30.56, 79.56], Rudraprayag: [30.28, 78.98], Devprayag: [30.15, 78.6],
  Karnaprayag: [30.26, 79.22], "Triyugi Narayan": [30.64, 78.98], Govindghat: [30.62, 79.56],
  Ghangaria: [30.7, 79.6], "Valley of Flowers": [30.73, 79.6], "Hemkund Sahib": [30.7, 79.62],
  Auli: [30.53, 79.57], Chopta: [30.48, 79.21], Tungnath: [30.49, 79.22], Chandrashila: [30.49, 79.22],
  Nainital: [29.38, 79.46], "Jim Corbett": [29.53, 78.77],
  Shimla: [31.1, 77.17], Manali: [32.24, 77.19], Kullu: [31.96, 77.11], Kasol: [32.01, 77.31],
  Dharamshala: [32.22, 76.32], "McLeod Ganj": [32.24, 76.32], Dalhousie: [32.53, 75.97], Khajjiar: [32.55, 76.06],
  Sarahan: [31.51, 77.79], Kinnaur: [31.58, 78.4], "Spiti Valley": [32.25, 78.03], Kaza: [32.23, 78.07],
  Srinagar: [34.08, 74.8], Gulmarg: [34.05, 74.38], Pahalgam: [34.02, 75.32], Sonmarg: [34.3, 75.29],
  Yusmarg: [33.83, 74.66], Doodhpathri: [33.86, 74.56], Katra: [32.99, 74.93], Chandanwari: [34.08, 75.4],
  Amarnath: [34.22, 75.5], Leh: [34.15, 77.58], "Sham Valley": [34.2, 77.2], "Khardung La": [34.28, 77.6],
  "Nubra Valley": [34.6, 77.55], Turtuk: [34.85, 76.83], "Pangong Lake": [33.76, 78.66], "Tso Moriri": [32.9, 78.3],
  Hanle: [32.78, 78.97], Kargil: [34.56, 76.13],
  Bagdogra: [26.68, 88.33], Gangtok: [27.33, 88.61], "Tsomgo Lake": [27.38, 88.76], "Baba Mandir": [27.37, 88.81],
  Lachen: [27.72, 88.56], Gurudongmar: [28.02, 88.71], "Gurudongmar Lake": [28.02, 88.71], Lachung: [27.69, 88.74],
  Yumthang: [27.83, 88.7], "Yumthang Valley": [27.83, 88.7], Pelling: [27.3, 88.24], Ravangla: [27.3, 88.36],
  Zuluk: [27.25, 88.78], "Nathang Valley": [27.29, 88.81],
  Goa: [15.5, 73.83], "North Goa": [15.6, 73.75], "South Goa": [15.2, 73.95], "Old Goa": [15.5, 73.91],
  "Basilica of Bom Jesus": [15.5, 73.91], "Fort Aguada": [15.49, 73.77], Miramar: [15.48, 73.81],
  "Dona Paula": [15.45, 73.8], Calangute: [15.54, 73.76], Baga: [15.56, 73.75], Candolim: [15.52, 73.76],
  Anjuna: [15.58, 73.74], Vagator: [15.6, 73.74], Colva: [15.28, 73.92], Palolem: [15.01, 74.02],
  "Spice Plantation": [15.4, 74.0], "Dudhsagar Falls": [15.31, 74.31], Gokarna: [14.55, 74.32], Hampi: [15.33, 76.46],
  Kochi: [9.97, 76.24], Munnar: [10.09, 77.06], Thekkady: [9.6, 77.16], Alleppey: [9.5, 76.34],
  Kumarakom: [9.62, 76.43], Kovalam: [8.4, 76.98], Trivandrum: [8.52, 76.94], "Marari Beach": [9.6, 76.3],
  Chennai: [13.08, 80.27], Mahabalipuram: [12.62, 80.19], Pondicherry: [11.94, 79.81], Thanjavur: [10.79, 79.14],
  Kumbakonam: [10.96, 79.38], Chidambaram: [11.4, 79.69], Trichy: [10.8, 78.69], Madurai: [9.93, 78.12],
  Rameswaram: [9.29, 79.31], Kanyakumari: [8.08, 77.54], Ooty: [11.41, 76.7], Coonoor: [11.35, 76.8],
  Kodaikanal: [10.24, 77.49], Coimbatore: [11.02, 76.96], Mysore: [12.3, 76.64], Tirupati: [13.63, 79.42],
  Tiruchanur: [13.6, 79.45], Kanipakam: [13.27, 79.03], Srisailam: [16.07, 78.87],
  Ujjain: [23.18, 75.78], Omkareshwar: [22.25, 76.15], Maheshwar: [22.18, 75.59], Mandu: [22.36, 75.39],
  Somnath: [20.89, 70.4], Dwarka: [22.24, 68.97], Nageshwar: [22.34, 69.09], Trimbakeshwar: [19.93, 73.53],
  Bhimashankar: [19.07, 73.54], Grishneshwar: [20.02, 75.17], Deoghar: [24.49, 86.7],
  Varanasi: [25.32, 83.01], Ayodhya: [26.8, 82.2], Prayagraj: [25.44, 81.85], Chitrakoot: [25.2, 80.9],
  Nandigram: [26.71, 82.18], Shringverpur: [25.58, 81.64], Vindhyachal: [25.16, 82.5],
  "Bodh Gaya": [24.7, 84.99], Rajgir: [25.03, 85.42], Nalanda: [25.14, 85.44], Vaishali: [25.99, 85.13],
  Kesariya: [26.33, 84.86], Kushinagar: [26.74, 83.89], Sarnath: [25.38, 83.02], Shravasti: [27.51, 82.05],
  Lumbini: [27.47, 83.28], Kathmandu: [27.71, 85.32], Bhaktapur: [27.67, 85.43], Nagarkot: [27.72, 85.52],
  Pokhara: [28.21, 83.99], Chitwan: [27.53, 84.43], Jomsom: [28.78, 83.73], Muktinath: [28.82, 83.87],
  "Port Blair": [11.62, 92.73], "Havelock Island": [11.97, 92.99], "Neil Island": [11.83, 93.03],
  Baratang: [12.09, 92.75], Kavaratti: [10.57, 72.64], Agatti: [10.86, 72.19], Bangaram: [10.94, 72.29],
  Minicoy: [8.28, 73.05],
};

export function distanceKm(a: string, b: string): number | undefined {
  const p = placeCoords[a];
  const q = placeCoords[b];
  if (!p || !q) return undefined;
  const rad = Math.PI / 180;
  const dLat = (q[0] - p[0]) * rad;
  const dLon = (q[1] - p[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(p[0] * rad) * Math.cos(q[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
