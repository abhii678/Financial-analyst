from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
import os

class ReportService:
    def __init__(self):
        self.reports_dir = os.path.join(os.path.dirname(__file__), '../../reports')
        os.makedirs(self.reports_dir, exist_ok=True)
    
    def generate_portfolio_report(self, portfolio_data, output_path):
        """Generate a PDF portfolio performance report"""
        doc = SimpleDocTemplate(output_path, pagesize=letter)
        story = []
        styles = getSampleStyleSheet()
        
        # Title
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#1e40af'),
            spaceAfter=30
        )
        story.append(Paragraph(portfolio_data.get('title', 'Portfolio Report'), title_style))
        story.append(Spacer(1, 0.2*inch))
        
        # Summary
        story.append(Paragraph("Executive Summary", styles['Heading2']))
        story.append(Paragraph(
            f"Total Value: ${portfolio_data.get('total_value', 0):,.2f}<br/>"
            f"Total Return: ${portfolio_data.get('total_return', 0):,.2f} "
            f"({portfolio_data.get('total_return_percent', 0):.2f}%)",
            styles['Normal']
        ))
        story.append(Spacer(1, 0.3*inch))
        
        # Holdings table
        if portfolio_data.get('holdings'):
            story.append(Paragraph("Holdings", styles['Heading2']))
            data = [['Symbol', 'Quantity', 'Avg Cost', 'Current Value', 'P/L']]
            for holding in portfolio_data['holdings']:
                data.append([
                    holding.get('symbol', ''),
                    f"{holding.get('quantity', 0):.2f}",
                    f"${holding.get('average_cost', 0):.2f}",
                    f"${holding.get('current_value', 0):.2f}",
                    f"${holding.get('unrealized_gain', 0):.2f}"
                ])
            
            table = Table(data)
            table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 14),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
                ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
                ('GRID', (0, 0), (-1, -1), 1, colors.black)
            ]))
            story.append(table)
        
        doc.build(story)
        return output_path
