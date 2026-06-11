import xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

const inputPath = path.resolve('./Productos/Productos Distribuidora Vantex CA.xlsx');
const outputDir = path.resolve('./src/data');
const outputPath = path.join(outputDir, 'products.json');

try {
  console.log(`Reading file: ${inputPath}`);
  const workbook = xlsx.readFile(inputPath);
  const sheetName = workbook.SheetNames[0];
  const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
  
  const data = rawData.slice(1).map(item => ({
    id: Math.random().toString(36).substr(2, 9),
    name: item["__EMPTY"],
    unit: item["__EMPTY_1"],
    type: item["__EMPTY_2"],
    price: item["__EMPTY_3"],
    description: item["__EMPTY_4"] || "",
    photo: item["__EMPTY_5"] || ""
  })).filter(item => item.name && item.name !== "Si se quiere añadir más, incluirlos aquí");

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  console.log(`Successfully wrote ${data.length} items to ${outputPath}`);
} catch (error) {
  console.error("Error parsing the file:", error);
}
