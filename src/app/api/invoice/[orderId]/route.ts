export const runtime = 'nodejs';
import { NextRequest, NextResponse } from 'next/server';
import jsPDF from 'jspdf';

interface ProductData {
    documentId: string;
    productName: string;
    productPrice: number;
    productImages?: Array<{ url: string }>;
    product_type?: { productTypeName: string };
    product_gender?: { GenderName: string };
}

interface OrderItem {
    name: string;
    price: number;
    qty: number;
}

interface OrderData {
    orderNumber: string;
    date: string;
    total: number;
    items: OrderItem[];
    shipping: string;
    billing: string;
    payment: string;
}

const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

async function fetchOrder(orderId: string): Promise<OrderData> {
    // For demo, fetch products and mock an order
    const res = await fetch(
        `${baseUrl}/api/products?populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
        { cache: 'no-store' }
    );
    const data = await res.json();
    const products = (data.data || []) as ProductData[];
    // Pick some products for the order
    const items: OrderItem[] = products.slice(0, 2).map((product: ProductData) => ({
        name: product.productName,
        price: product.productPrice,
        qty: 1,
    }));
    return {
        orderNumber: orderId,
        date: new Date().toLocaleDateString(),
        total: items.reduce((sum: number, i: OrderItem) => sum + i.price * i.qty, 0),
        items,
        shipping: '123 Main St, New York, NY 10001',
        billing: '123 Main St, New York, NY 10001',
        payment: 'Credit Card (****1234)',
    };
}

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ orderId: string }> }
) {
    const { orderId } = await params;
    const order = await fetchOrder(orderId);

    // Create PDF using jsPDF
    const doc = new jsPDF();

    // Set colors
    const primaryColor = [59, 130, 246] as const; // Blue
    const secondaryColor = [107, 114, 128] as const; // Gray
    const accentColor = [34, 197, 94] as const; // Green

    // Header with gradient effect
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 40, 'F');

    // Company logo/name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('BUY MORE', 20, 25);

    // Tagline
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Premium Fashion & Lifestyle', 20, 32);

    // Invoice title on the right
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE', 150, 25);

    // Invoice details box
    doc.setFillColor(248, 250, 252); // Light gray background
    doc.rect(120, 45, 80, 35, 'F');
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(120, 45, 80, 35, 'S');

    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE #', 125, 55);
    doc.text('DATE', 125, 65);
    doc.text('DUE DATE', 125, 75);

    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    doc.text(order.orderNumber, 160, 55);
    doc.text(order.date, 160, 65);
    doc.text(order.date, 160, 75);

    // Billing & Shipping Information
    const startY = 90;

    // Billing Information
    doc.setFillColor(248, 250, 252);
    doc.rect(20, startY, 85, 40, 'F');
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(20, startY, 85, 40, 'S');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('BILL TO', 25, startY + 8);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('John Doe', 25, startY + 18);
    doc.text(order.billing, 25, startY + 28);

    // Shipping Information
    doc.setFillColor(248, 250, 252);
    doc.rect(115, startY, 85, 40, 'F');
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(115, startY, 85, 40, 'S');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('SHIP TO', 120, startY + 8);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('John Doe', 120, startY + 18);
    doc.text(order.shipping, 120, startY + 28);

    // Items Table Header
    const tableStartY = startY + 55;
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(20, tableStartY, 170, 12, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('ITEM', 25, tableStartY + 8);
    doc.text('QTY', 120, tableStartY + 8);
    doc.text('PRICE', 140, tableStartY + 8);
    doc.text('TOTAL', 170, tableStartY + 8);

    // Items Table Content
    let currentY = tableStartY + 12;
    order.items.forEach((item: OrderItem, idx: number) => {
        const bgColor = idx % 2 === 0 ? [248, 250, 252] : [255, 255, 255];
        doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
        doc.rect(20, currentY, 170, 15, 'F');

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(item.name, 25, currentY + 8);
        doc.text(item.qty.toString(), 120, currentY + 8);
        doc.text(`$${item.price.toFixed(2)}`, 140, currentY + 8);
        doc.text(`$${(item.price * item.qty).toFixed(2)}`, 170, currentY + 8);

        currentY += 15;
    });

    // Payment Information
    doc.setFillColor(248, 250, 252);
    doc.rect(20, currentY + 5, 85, 30, 'F');
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.rect(20, currentY + 5, 85, 30, 'S');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('PAYMENT METHOD', 25, currentY + 15);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(order.payment, 25, currentY + 25);

    // Total Section
    doc.setFillColor(248, 250, 252);
    doc.rect(115, currentY + 5, 75, 30, 'F');
    doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.rect(115, currentY + 5, 75, 30, 'S');

    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL', 120, currentY + 20);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(`$${order.total.toFixed(2)}`, 120, currentY + 30);

    // Footer
    const footerY = 270;
    doc.setFillColor(248, 250, 252);
    doc.rect(0, footerY, 210, 30, 'F');
    doc.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.line(20, footerY, 190, footerY);

    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text('Thank you for your business!', 20, footerY + 10);
    doc.text('Developed by sabbir | Courtesy of sabbir.dev', 20, footerY + 18);
    doc.text('www.buymore.com | support@buymore.com', 20, footerY + 26);

    // Add some decorative elements
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(0.5);
    doc.line(20, 45, 190, 45);

    // Add a small logo/icon placeholder
    doc.setFillColor(255, 255, 255);
    doc.circle(15, 20, 8, 'F');
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.circle(15, 20, 8, 'S');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('BM', 12, 24);

    // Get PDF as buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'));

    return new NextResponse(pdfBuffer, {
        status: 200,
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="invoice-${orderId}.pdf"`,
        },
    });
}