"""Monta a planilha de prospecção da Omni a partir de um JSON de leads.

Uso:
  python montar_planilha.py leads.json "saida.xlsx"
  python montar_planilha.py --teste        (confere se tudo funciona)

leads.json = lista de objetos com as chaves de CAMPOS_DO_LEAD (as que faltarem ficam
"não encontrado"). A copy é colocada aqui, igual para todos: não escreva no JSON.
"""
import json
import sys
from datetime import date
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill

# Copy aprovada pelo Ephram em 2026-12-12. Mudou a copy? Mude só aqui.
# O CRM só tem 3 caixas de mensagem; a abertura vai em "Abordagem personalizada",
# que ele mostra no topo da aba Mensagens.
COPY = {
    "Abordagem personalizada": "Mensagem de abertura (mande antes da primeira): Olá, boa tarde!",
    "Primeira mensagem": (
        "Prazer, me chamo Ephram e faço parte da Omni Marketing!\n\n"
        "Desenvolvemos sites profissionais do zero e modernizamos sites já existentes, "
        "oferecendo uma demonstração gratuita e sem compromisso.\n\n"
        "Podemos marcar uma breve reunião para você conhecer nosso trabalho e conversarmos "
        "sobre um projeto para o site da sua empresa?"
    ),
    "Follow-up 1": (
        "Olá, tudo bem? Conseguiu ver minha mensagem anterior?\n\n"
        "Gostaria de apresentar algumas ideias para o site da sua empresa. "
        "Podemos marcar uma breve reunião?"
    ),
    "Follow-up 2": (
        "Olá! Passando para saber se existe interesse em desenvolver ou modernizar o site "
        "da sua empresa.\n\n"
        "Caso tenha interesse, podemos agendar uma conversa sem compromisso!"
    ),
}

# Nomes iguais aos que o CRM de prospecção lê (crm-prospeccao-seven.vercel.app).
CAMPOS_DO_LEAD = [
    "Prioridade", "Clínica", "Responsável", "Especialidade", "Cidade", "Estado", "Endereço", "Nota Google",
    "Avaliações", "Telefone", "WhatsApp", "Instagram", "Google Maps", "Site próprio",
    "Site", "E-mail", "Principal problema", "Observações",
]
COLUNAS = ["ID"] + CAMPOS_DO_LEAD + list(COPY) + ["Status", "Data da prospecção", "Fonte"]
VAZIO = "não encontrado"
LARGURA = {"Clínica": 32, "Google Maps": 30, "Site": 30, "Principal problema": 40,
           "Observações": 30, "Instagram": 22, "E-mail": 28, "WhatsApp": 18, "Telefone": 18}


def link(coluna, valor):
    """Endereço clicável para a célula, ou None."""
    if not valor or valor == VAZIO:
        return None
    if coluna in ("Google Maps", "Site") and valor.startswith("http"):
        return valor
    if coluna == "Instagram":
        return "https://www.instagram.com/" + valor.lstrip("@").strip("/")
    if coluna == "WhatsApp":
        numero = "".join(c for c in valor if c.isdigit())
        if len(numero) in (10, 11):
            numero = "55" + numero
        return "https://wa.me/" + numero if len(numero) >= 12 else None
    if coluna == "E-mail" and "@" in valor:
        return "mailto:" + valor
    return None


def montar(leads, saida):
    wb = Workbook()
    ws = wb.active
    ws.title = "Leads"
    ws.append(COLUNAS)
    hoje = date.today().isoformat()
    for i, lead in enumerate(leads, 1):
        linha = {c: str(lead.get(c) or "").strip() or VAZIO for c in CAMPOS_DO_LEAD}
        linha.update(COPY, ID=i, Status="A abordar", **{"Data da prospecção": hoje, "Fonte": "Google Maps"})
        ws.append([linha[c] for c in COLUNAS])
        for col, nome in enumerate(COLUNAS, 1):
            url = link(nome, str(linha[nome]))
            if url:
                cel = ws.cell(row=i + 1, column=col)
                cel.hyperlink = url
                cel.font = Font(color="0563C1", underline="single")

    verde = PatternFill("solid", fgColor="006100")
    for col, nome in enumerate(COLUNAS, 1):
        cab = ws.cell(row=1, column=col)
        cab.font = Font(bold=True, color="FFFFFF")
        cab.fill = verde
        cab.alignment = Alignment(wrap_text=True, vertical="center")
        letra = cab.column_letter
        ws.column_dimensions[letra].width = 45 if nome in COPY else LARGURA.get(nome, 14)
        for cel in ws[letra][1:]:
            cel.alignment = Alignment(wrap_text=True, vertical="top")
    ws.freeze_panes = "C2"
    ws.auto_filter.ref = ws.dimensions
    Path(saida).parent.mkdir(parents=True, exist_ok=True)
    wb.save(saida)
    return len(leads)


def teste():
    import tempfile
    leads = [{"Clínica": "Clínica Teste", "WhatsApp": "(11) 98765-4321", "Instagram": "@teste",
              "Site": "https://exemplo.com.br", "Site próprio": "Sim", "Prioridade": "Média"},
             {"Clínica": "Sem Site Ltda", "Site próprio": "Não", "Prioridade": "Alta"}]
    saida = Path(tempfile.mkdtemp()) / "teste.xlsx"
    assert montar(leads, saida) == 2
    ws = load_workbook(saida)["Leads"]
    cab = [c.value for c in ws[1]]
    assert cab == COLUNAS
    l2 = dict(zip(cab, [c.value for c in ws[2]]))
    l3 = dict(zip(cab, [c.value for c in ws[3]]))
    assert l2["Primeira mensagem"] == COPY["Primeira mensagem"]
    assert l2["Abordagem personalizada"].endswith("Olá, boa tarde!")
    assert ws.cell(row=2, column=cab.index("WhatsApp") + 1).hyperlink.target == "https://wa.me/5511987654321"
    assert l3["Site"] == VAZIO and l3["ID"] == 2 and l3["Status"] == "A abordar"
    assert link("WhatsApp", "1234") is None
    print("ok: planilha de teste conferida")


if __name__ == "__main__":
    if sys.argv[1:] == ["--teste"]:
        teste()
    elif len(sys.argv) == 3:
        leads = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
        print(f"{montar(leads, sys.argv[2])} leads em {sys.argv[2]}")
    else:
        sys.exit(__doc__)
