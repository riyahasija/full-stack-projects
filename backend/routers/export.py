from fastapi import APIRouter, Depends, BackgroundTasks
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from models.subscription import Subscription
from models.user import User
from routers.auth import get_current_user
import os
from fpdf import FPDF
from datetime import datetime

router = APIRouter()

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        self.cell(0, 10, 'SubNotify - Subscription Report', 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, f'Page {self.page_no()}', 0, 0, 'C')

@router.get("/report")
def export_report(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    subs = db.query(Subscription).filter(Subscription.user_id == current_user.id).all()
    monthly_spending = sum(s.cost for s in subs if s.status == "ACTIVE")
    annual_spending = monthly_spending * 12

    pdf = PDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    # Summary
    pdf.set_font("Arial", 'B', 12)
    pdf.cell(0, 10, "Spending Summary", 0, 1)
    pdf.set_font("Arial", size=12)
    pdf.cell(0, 10, f"Total Monthly Spending: ${monthly_spending:.2f}", 0, 1)
    pdf.cell(0, 10, f"Total Annual Spending: ${annual_spending:.2f}", 0, 1)
    pdf.ln(10)

    # Subscriptions List
    pdf.set_font("Arial", 'B', 12)
    pdf.cell(0, 10, "All Subscriptions", 0, 1)
    pdf.set_font("Arial", size=10)
    
    # Table Header
    pdf.set_fill_color(200, 220, 255)
    pdf.cell(60, 10, 'Name', 1, 0, 'C', 1)
    pdf.cell(40, 10, 'Category', 1, 0, 'C', 1)
    pdf.cell(30, 10, 'Cost', 1, 0, 'C', 1)
    pdf.cell(40, 10, 'Renewal Date', 1, 0, 'C', 1)
    pdf.cell(20, 10, 'Status', 1, 1, 'C', 1)

    # Table Body
    for sub in subs:
        pdf.cell(60, 10, sub.name, 1)
        pdf.cell(40, 10, sub.category, 1)
        pdf.cell(30, 10, f"${sub.cost:.2f}", 1)
        short_date = sub.renewal_date.strftime("%Y-%m-%d") if sub.renewal_date else "N/A"
        pdf.cell(40, 10, short_date, 1)
        pdf.cell(20, 10, sub.status.value, 1, 1)

    export_dir = "exports"
    os.makedirs(export_dir, exist_ok=True)
    filename = f"{export_dir}/report_{current_user.id}_{int(datetime.now().timestamp())}.pdf"
    
    pdf.output(filename)

    return FileResponse(filename, filename=f"SubNotify_Report_{datetime.now().strftime('%Y-%m-%d')}.pdf", media_type="application/pdf")
