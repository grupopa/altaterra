import { NextRequest, NextResponse } from "next/server";

interface ContactData {
  nome: string;
  email: string;
  telefone: string;
  empresa: string;
  mensagem: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactData = await request.json();

    // Validate required fields
    if (!body.nome || !body.email || !body.empresa || !body.mensagem) {
      return NextResponse.json(
        { error: "Campos obrigatórios não preenchidos" },
        { status: 400 },
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 },
      );
    }

    // In production, integrate with:
    // - Email provider (Resend, SendGrid, etc.)
    // - CRM (HubSpot, Pipedrive, etc.)
    // - Slack notification
    // For now, log to console and return success
    console.log("Nova mensagem de contato:", {
      nome: body.nome,
      email: body.email,
      telefone: body.telefone || "N/A",
      empresa: body.empresa,
      mensagem: body.mensagem,
      timestamp: new Date().toISOString(),
    });

    // Simulate async processing
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        message: "Mensagem enviada com sucesso!",
        id: `msg_${Date.now()}`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Erro no envio de contato:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
