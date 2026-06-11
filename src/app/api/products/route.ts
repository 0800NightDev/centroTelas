import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const productsFilePath = path.join(process.cwd(), "src", "data", "products.json");

export async function PUT(req: Request) {
  try {
    const updatedProduct = await req.json();
    const fileContents = fs.readFileSync(productsFilePath, "utf8");
    const products = JSON.parse(fileContents);

    const index = products.findIndex((p: any) => p.id === updatedProduct.id);
    if (index === -1) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
    }

    products[index] = { ...products[index], ...updatedProduct };
    
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2), "utf8");
    return NextResponse.json({ success: true, product: products[index] });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const newProduct = await req.json();
    const fileContents = fs.readFileSync(productsFilePath, "utf8");
    const products = JSON.parse(fileContents);

    // Generate random ID
    const newId = Math.random().toString(36).substring(2, 11);
    const product = { ...newProduct, id: newId };
    
    products.unshift(product);
    
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2), "utf8");
    return NextResponse.json({ success: true, product });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    const fileContents = fs.readFileSync(productsFilePath, "utf8");
    let products = JSON.parse(fileContents);

    products = products.filter((p: any) => p.id !== id);
    
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2), "utf8");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
