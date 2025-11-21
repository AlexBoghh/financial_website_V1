from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.enums import TA_JUSTIFY, TA_CENTER, TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib.colors import black, grey

# Create PDF
pdf_filename = "Independent_Contractor_Service_Agreement.pdf"
doc = SimpleDocTemplate(pdf_filename, pagesize=A4,
                        rightMargin=72, leftMargin=72,
                        topMargin=72, bottomMargin=72)

# Container for the 'Flowable' objects
elements = []

# Define styles
styles = getSampleStyleSheet()

# Custom styles
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Heading1'],
    fontSize=16,
    textColor=black,
    spaceAfter=30,
    alignment=TA_CENTER,
    fontName='Helvetica-Bold'
)

heading_style = ParagraphStyle(
    'CustomHeading',
    parent=styles['Heading2'],
    fontSize=12,
    textColor=black,
    spaceAfter=12,
    spaceBefore=12,
    fontName='Helvetica-Bold'
)

body_style = ParagraphStyle(
    'CustomBody',
    parent=styles['BodyText'],
    fontSize=10,
    textColor=black,
    spaceAfter=12,
    alignment=TA_JUSTIFY,
    leading=14
)

# Title
title = Paragraph("INDEPENDENT CONTRACTOR SERVICE AGREEMENT", title_style)
elements.append(title)
elements.append(Spacer(1, 0.2*inch))

# Introduction
intro_text = """This Independent Contractor Service Agreement ("Agreement") is made between:"""
elements.append(Paragraph(intro_text, body_style))

party1 = """(1) <b>Moiotso Limited</b>, a company incorporated in England and Wales under company number 10661876,
with its registered address at, London W4 4AG, United Kingdom, and contact email mohammed@moiotso.com
and telephone +44 (0)20 3974 2122 (the "Company"); and"""
elements.append(Paragraph(party1, body_style))

party2 = """(2) <b>Alexandru Bogdan Florin</b>, holder of identification number X7724549E, residing at
Carrer Ronda 3, 1º 2ª, 12200 Onda, Castellón, Spain, and contact email alex.tales95@gmail.com (the "Contractor")."""
elements.append(Paragraph(party2, body_style))

parties_text = """The Company and the Contractor are hereinafter collectively referred to as the "Parties"
and individually as a "Party"."""
elements.append(Paragraph(parties_text, body_style))

whereas1 = """<b>WHEREAS</b>, the Contractor has been providing remote UX/UI design services to the Company
since 1 December 2024; and"""
elements.append(Paragraph(whereas1, body_style))

whereas2 = """<b>WHEREAS</b>, the Parties now wish to record the terms of that engagement in this Agreement."""
elements.append(Paragraph(whereas2, body_style))

elements.append(Spacer(1, 0.3*inch))

# Section 1
elements.append(Paragraph("1. SCOPE OF SERVICES", heading_style))
elements.append(Paragraph("""1.1 The Company engages the Contractor, and the Contractor agrees, to provide
remote UX/UI design services and related design, development and consulting services for the Company's digital
products and projects (the "Services").""", body_style))
elements.append(Paragraph("""1.2 The Contractor shall perform the Services on a remote basis using their own
tools and equipment.""", body_style))

# Section 2
elements.append(Paragraph("2. TERM", heading_style))
elements.append(Paragraph("""2.1 This Agreement is effective as of 1 December 2024 (the "Effective Date").""",
body_style))
elements.append(Paragraph("""2.2 The engagement under this Agreement commenced on the Effective Date and is set
to continue for a period of twenty-four (24) months, ending on 30 November 2026, unless terminated earlier in
accordance with clause 9 (Termination).""", body_style))

# Section 3
elements.append(Paragraph("3. FEES AND PAYMENT", heading_style))
elements.append(Paragraph("""3.1 In consideration for the Services, the Company shall pay the Contractor a gross
annual fee of GBP 21,000 (twenty-one thousand pounds sterling) (the "Annual Fee").""", body_style))
elements.append(Paragraph("""3.2 The Annual Fee is intended to reflect the overall Services provided by the
Contractor over the course of a year and shall be paid in monthly instalments. The amount invoiced in any given
month may vary depending on project requirements and the hours worked by the Contractor during that month.""",
body_style))
elements.append(Paragraph("""3.3 The Contractor shall issue invoices to the Company on a monthly basis, in
accordance with applicable legal and tax requirements. Each invoice shall describe the Services performed and,
where relevant, the hours worked during the relevant period.""", body_style))
elements.append(Paragraph("""3.4 The Company shall pay each undisputed invoice within 30 days of receipt, by bank
transfer or such other method as may be agreed between the Parties.""", body_style))

# Section 4
elements.append(Paragraph("4. INDEPENDENT CONTRACTOR STATUS", heading_style))
elements.append(Paragraph("""4.1 The relationship between the Company and the Contractor is that of independent
contractor and principal–contractor. Nothing in this Agreement shall be construed as creating a relationship of
employer and employee, partnership, joint venture or agency between the Parties.""", body_style))
elements.append(Paragraph("""4.2 The Contractor is not an employee of the Company and shall not be entitled to any
employee benefits, including but not limited to paid holidays, sick pay, pension contributions or other statutory
employment benefits that may be available to employees under the laws of any jurisdiction.""", body_style))

# Section 5
elements.append(Paragraph("5. TAXES AND SOCIAL SECURITY", heading_style))
elements.append(Paragraph("""5.1 The Contractor is solely responsible for the payment of all applicable taxes,
social security contributions and any other statutory payments arising from the fees received under this Agreement
in the Contractor's country of residence and/or tax residency, as applicable from time to time.""", body_style))
elements.append(Paragraph("""5.2 The Company shall not withhold or remit any taxes, social security or similar
contributions on behalf of the Contractor, unless required to do so by applicable law.""", body_style))

# Section 6
elements.append(Paragraph("6. WORKING ARRANGEMENTS", heading_style))
elements.append(Paragraph("""6.1 The Contractor shall organise their own working time in order to deliver the
Services in a timely and professional manner. There is no obligation on the Contractor to work any minimum number
of hours, save as may be specifically agreed for particular projects.""", body_style))
elements.append(Paragraph("""6.2 The Contractor may perform the Services remotely from any location in their
capacity as an independent freelancer, provided that (a) the Contractor has the legal right to work from that
location, and (b) the performance and timely delivery of the Services are not adversely affected.""", body_style))
elements.append(Paragraph("""6.3 The Contractor shall perform the Services with reasonable skill and care, in
accordance with good industry practice for UX/UI design and related digital product work.""", body_style))
elements.append(Paragraph("""6.4 The Contractor shall comply with any reasonable policies, procedures and brand or
design guidelines provided by the Company, to the extent they are applicable to an external contractor.""",
body_style))
elements.append(Paragraph("""6.5 The Contractor is responsible for ensuring that they hold any visas, permits or
other authorisations required to legally reside in, and perform the Services from, the country in which they are
physically located from time to time.""", body_style))

# Section 7
elements.append(Paragraph("7. CONFIDENTIALITY", heading_style))
elements.append(Paragraph("""7.1 The Contractor agrees to keep confidential and not to disclose to any third party
any confidential information of the Company, including but not limited to business plans, technical information,
product ideas, source code, designs, user data, financial information and any other information which by its nature
is confidential ("Confidential Information").""", body_style))
elements.append(Paragraph("""7.2 The obligations in this clause 7 shall not apply to information which (a) is or
becomes publicly available other than through a breach of this Agreement, (b) is lawfully received from a third
party without restriction, or (c) is independently developed by the Contractor without use of the Company's
Confidential Information.""", body_style))
elements.append(Paragraph("""7.3 The obligations in this clause 7 shall continue in force for three (3) years after
termination of this Agreement.""", body_style))

# Section 8
elements.append(Paragraph("8. INTELLECTUAL PROPERTY", heading_style))
elements.append(Paragraph("""8.1 Subject to the Patents Act 1977 and the Copyright, Designs and Patents Act 1988,
any invention, design, or copyright work, including without limitation all documents, data, drawings, specifications,
articles, computer programmes, object codes, source codes, network designs, business logic, notes, sketches, drawings,
reports, modifications, tools, scripts or other items ("Works"), made by you during the course of your contractor
agreement with the Company (as part of the course of your duties at work) shall immediately upon creation or
performance vest in and shall be and remain the sole and exclusive property of the Company, and you hereby
irrevocably and unconditionally assign to the Company all right, title and interest in and to the same.""",
body_style))
elements.append(Paragraph("""8.2 You must promptly notify the Company of any Works which you create, which will
become the absolute property of the Company, and you hereby unconditionally waive in favour of the Company all
rights (if any) you may have under Chapter IV (moral rights) of the Copyright, Designs and Patents Act 1988
(or foreign corresponding rights) in connection with the authorship of any Works, wherever in the world enforceable,
including without limitation the right to be identified as the author of such Works and the right not to have such
Works altered or subjected to derogatory treatment.""", body_style))
elements.append(Paragraph("""8.3 You agree to execute any formal and additional assignment required by the Company
to vest or confirm the vesting in it of all rights in any Works as set out in this Clause 8 at the expense of the
Company.""", body_style))
elements.append(Paragraph("""8.4 Unless otherwise agreed in writing, all intellectual property rights in the
deliverables and work product created by the Contractor specifically for the Company in the course of providing
the Services (the "Deliverables") shall be owned by the Company.""", body_style))
elements.append(Paragraph("""8.5 The terms and obligations of this Clause 8 shall survive the expiry or termination
of your contractor agreement for any reason.""", body_style))

# Section 9
elements.append(Paragraph("9. TERMINATION", heading_style))
elements.append(Paragraph("""9.1 Either Party may terminate this Agreement for convenience by giving the other Party
not less than 30 days' prior written notice.""", body_style))
elements.append(Paragraph("""9.2 Either Party may terminate this Agreement with immediate effect by written notice
if the other Party commits a material breach of this Agreement and, where the breach is capable of remedy, fails to
remedy that breach within 14 days of receipt of written notice requiring it to do so.""", body_style))
elements.append(Paragraph("""9.3 Upon termination of this Agreement, the Contractor shall be entitled to payment for
all Services properly performed up to the effective date of termination and shall deliver to the Company any completed
or partially completed Deliverables that have been paid for.""", body_style))

# Section 10
elements.append(Paragraph("10. DATA PROTECTION", heading_style))
elements.append(Paragraph("""10.1 Each Party shall comply with applicable data protection and privacy laws in
connection with any personal data processed under or in connection with this Agreement.""", body_style))

# Section 11
elements.append(Paragraph("11. GOVERNING LAW AND JURISDICTION", heading_style))
elements.append(Paragraph("""11.1 This Agreement and any dispute or claim arising out of or in connection with it
shall be governed by and construed in accordance with the laws of England and Wales.""", body_style))
elements.append(Paragraph("""11.2 The Parties irrevocably agree that the courts of England and Wales shall have
exclusive jurisdiction to settle any dispute or claim arising out of or in connection with this Agreement.""",
body_style))

# Section 12
elements.append(Paragraph("12. ENTIRE AGREEMENT", heading_style))
elements.append(Paragraph("""12.1 This Agreement constitutes the entire agreement between the Parties in relation to
its subject matter and supersedes all prior discussions, understandings or agreements between them, whether written or
oral, relating to such subject matter.""", body_style))

elements.append(Spacer(1, 0.2*inch))

# Signature section
elements.append(Paragraph("IN WITNESS WHEREOF, the Parties have executed this Agreement as of the dates set out below.",
body_style))
elements.append(Spacer(1, 0.15*inch))

# Create signature style for left-aligned text
signature_style = ParagraphStyle(
    'SignatureStyle',
    parent=styles['BodyText'],
    fontSize=9,
    textColor=black,
    spaceAfter=3,
    alignment=TA_LEFT,
    leading=11
)

# Create two-column signature boxes
signature_data = [
    [
        Paragraph("<b>SIGNED FOR AND ON BEHALF OF THE COMPANY</b>", signature_style),
        Paragraph("<b>SIGNED BY THE CONTRACTOR</b>", signature_style)
    ],
    [
        Paragraph("<br/>", signature_style),
        Paragraph("<br/>", signature_style)
    ],
    [
        Paragraph("Signature: _______________________________", signature_style),
        Paragraph("Signature: _______________________________", signature_style)
    ],
    [
        Paragraph("Company: <b>Moiotso Limited</b>", signature_style),
        Paragraph("Name: <b>Alexandru Bogdan Florin</b>", signature_style)
    ],
    [
        Paragraph("Name: <b>Mohammed Shaik</b>", signature_style),
        Paragraph("ID No.: <b>X7724549E</b>", signature_style)
    ],
    [
        Paragraph("Title: <b>Director</b>", signature_style),
        Paragraph("", signature_style)
    ],
    [
        Paragraph("Date: _______________________________", signature_style),
        Paragraph("Date: _______________________________", signature_style)
    ]
]

# Create table
signature_table = Table(signature_data, colWidths=[3.25*inch, 3.25*inch])

# Style the table
signature_table.setStyle(TableStyle([
    ('BOX', (0, 0), (0, -1), 1, grey),
    ('BOX', (1, 0), (1, -1), 1, grey),
    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
]))

elements.append(signature_table)

# Build PDF
doc.build(elements)

print(f"PDF created successfully: {pdf_filename}")
