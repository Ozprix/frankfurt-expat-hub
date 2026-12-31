"""Generate the printable original bilingual handover record (requires reportlab).
Run from the repository root. No data input, network access or upload."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

out = Path('public/guides/apartment-handover-checklist.pdf')
font_dir = Path('/usr/share/fonts/truetype/dejavu')
if not font_dir.exists():
    raise SystemExit('Install DejaVu Sans fonts or adjust font_dir for your system.')
pdfmetrics.registerFont(TTFont('DVS', str(font_dir / 'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('DVS-B', str(font_dir / 'DejaVuSans-Bold.ttf')))
w, h = A4
c = canvas.Canvas(str(out), pagesize=A4, pageCompression=1)
c.setTitle('Apartment handover record / Wohnungsübergabeprotokoll')
c.setAuthor('Frankfurt Expat Services')
ink, teal, soft, rule = map(HexColor, ['#173d35', '#0f675b', '#edf6f1', '#a8bdb4'])
M = 38
R = w-38
def txt(x,y,text,size=9.0,bold=False,color=ink):
    c.setFillColor(color);c.setFont('DVS-B' if bold else 'DVS',size);c.drawString(x,y,text)
def line(x1,y,x2):
    c.setStrokeColor(rule);c.setLineWidth(.7);c.line(x1,y,x2,y)
def field(y,label,x=M,x2=R):
    txt(x,y,label,8.7,True);line(x,y-20,x2)
def section(y,title):
    c.setFillColor(soft);c.roundRect(M,y-7,R-M,23,5,fill=1,stroke=0)
    txt(M+8,y,title,10.4,True)
def heading(n,title,sub):
    txt(M,h-39,'FRANKFURT EXPAT SERVICES  •  FREE PRINTABLE',9,True,teal)
    txt(M,h-67,title,21,True);txt(M,h-84,sub,9)
    line(M,h-97,R)
    line(M,39,R);txt(M,24,'frankfurtexpatservices.com  |  Practical blank record, not legal advice.',8)
    c.setFont('DVS',8);c.setFillColor(ink);c.drawRightString(R,24,f'{n} / 2')
def table(x,y,cols,rows,heights):
    for i,(row,rh) in enumerate(zip(rows,heights)):
        if i==0:
            c.setFillColor(soft);c.rect(x,y-rh,sum(cols),rh,fill=1,stroke=0)
        c.setStrokeColor(rule);c.setLineWidth(.7);c.rect(x,y-rh,sum(cols),rh,fill=0,stroke=1)
        cx=x
        for j,(cell,cw) in enumerate(zip(row,cols)):
            if j:c.line(cx,y,cx,y-rh)
            if cell:
                for k,part in enumerate(cell.split('\n')):
                    if pdfmetrics.stringWidth(part,'DVS-B' if i==0 else 'DVS',8.4)>cw-10: raise ValueError(part)
                    txt(cx+5,y-12-10*k,part,8.4,i==0)
            cx+=cw
        y-=rh
    return y
heading(1,'Apartment handover record','Wohnungsübergabeprotokoll | Move-in / Einzug')
field(h-120,'Property / Wohnung, Anschrift')
field(h-164,'Date & time / Datum, Uhrzeit',M,282);field(h-164,'Tenant / Mieter:in',300,R)
field(h-208,'Landlord or representative / Vermieter:in oder Vertretung')
section(h-253,'01  Room condition / Raumzustand')
txt(M,h-277,'Describe defects and photo references. If not checked, write “nicht geprüft”.',8.5)
col=[115,295,109.28]
rows=[['Room / Raum','Condition & defects / Zustand und Mängel','Photo / Foto-Nr.'],
      ['Entrance / Flur','',''],['Living room /\nWohnzimmer','',''],['Bedroom /\nSchlafzimmer','',''],['Kitchen / Küche','',''],['Bathroom / Bad','',''],['Other / Sonstiges','','']]
y=table(M,h-288,col,rows,[26]+[37]*6)
section(y-25,'02  Meter readings / Zählerstände')
txt(M,y-47,'Record the correct meter, number, reading and unit. Take a dated photo.',8.5)
table(M,y-56,[123,145,151,100.28],[['Meter / Zähler','Number / Nummer','Reading / Stand','Unit / Einheit'],['Electricity / Strom','','','kWh'],['Gas','','',''],['Cold water /\nKaltwasser','','','m³'],['Hot water /\nWarmwasser','','','m³']],[25]+[25]*4)
c.showPage()
heading(2,'Keys, defects & follow-up','Schlüssel, Mängel und Absprachen')
field(h-120,'Property / Wohnung, Anschrift')
section(h-164,'03  Keys / Schlüssel')
table(M,h-186,[185,75,185,74.28],[['Type / Art','Count /\nAnzahl','Type / Art','Count /\nAnzahl'],['Apartment / Wohnung','','Mailbox / Briefkasten',''],['Building / Haustür','','Cellar / Keller',''],['Access fob / Transponder','','Other / Sonstige','']],[25]+[27]*3)
section(h-321,'04  Defects & agreed actions / Mängel und Absprachen')
table(M,h-343,[120,155,150,94.28],[['Room & photo /\nRaum, Foto-Nr.','Defect / Mangel','Agreed action /\nVereinbarte Maßnahme','Who & when /\nWer, Termin'],['','','',''],['','','',''],['','','','']],[36,58,58,58])
field(h-578,'Unresolved points / Offene Punkte')
section(h-630,'05  Signatures if agreed / Unterschriften bei Einigung')
txt(M,h-651,'Sign only a record you agree with and keep a copy for each side.',8.6)
txt(M,h-664,'Nur ein zutreffendes Protokoll unterschreiben; beide behalten eine Kopie.',8.6)
field(h-696,'Tenant / Mieter:in, date / Datum',M,280);field(h-696,'Landlord / Vermieter:in, date / Datum',300,R)
txt(M,h-739,'Keep the completed form privately. Do not upload signed records or personal photos.',8.3,False,teal)
c.save()
print(out)
