import { conferenceName } from './profile.mjs';

// Only these selected artifacts are prepared for publication. Paths are relative
// to the CV workspace for sources and to the website root for public assets.
function document(id, title, description, source, project, name, format = 'pdf') {
  const folder = `assets/documents/${project}`;
  return {
    id, title, description, source,
    kind: format === 'pptx' ? 'Presentation' : format === 'xlsx' ? 'Test workbook' : format === 'docx' ? 'Document' : 'PDF report',
    pdfPath: `${folder}/${name}.pdf`,
    originalPath: format === 'pdf' ? null : `${folder}/${name}.${format}`,
  };
}
export const documentsByProject = {
  finassist: [
    document('ba-specification', 'BA document & system architecture', 'Agent responsibilities, functional specifications, data contracts and architecture review notes.', 'Ref/Fin/BA doc.docx', 'finassist', 'ba-specification', 'docx'),
    document('sebl-manuscript', 'Accepted conference manuscript', `The collaborative FINASSIST manuscript accepted for the ${conferenceName} conference; awaiting publication.`, 'Ref/Fin/SEBL_MainManuscript-FinAssist_15092026.docx', 'finassist', 'sebl-manuscript', 'docx'),
    document('conference-abstract', 'Conference abstract', 'Conference contents and abstract listing the FINASSIST research team.', 'VPBANK/Minhchung/04.pdf', 'finassist', 'conference-abstract'),
  ],
  'spot-etf': [
    document('research-analysis', 'Spot ETF research analysis', 'The detailed team analysis; my contribution covered data sourcing, Power BI charts and writing for Parts I and II.', 'Ref/Hackathon/NỘI DUNG PHÂN TÍCH.docx', 'spot-etf', 'research-analysis', 'docx'),
    document('inventory-presentation', 'Team Inventory presentation', 'The team presentation for the Fintech–Blockchain Hackathon research case.', 'Ref/Hackathon/Inventory.pptx', 'spot-etf', 'inventory-presentation', 'pptx'),
    document('infographic', 'Research infographic', 'A visual summary prepared for the team research case.', 'Ref/Hackathon/Infographic.pdf', 'spot-etf', 'infographic'),
  ],
  folmare: [
    document('web-report', 'Web development report', 'Customer/admin journeys, system design and evaluation of the team storefront prototype.', 'Ref/Web_ML/Nhom04_Report.pdf', 'folmare', 'web-report'),
    document('ml-report', 'Machine Learning report', 'Retail data preparation, time-series forecasting and the replenishment-support prototype.', 'Ref/Web_ML/261BIM401401_Nhom2_Report.pdf', 'folmare', 'ml-report'),
    document('testing-workbook', 'Testing & evaluation workbook', 'Functional cases, chatbot checks, responsive observations and Lighthouse results across the workbook sheets.', 'Ref/Web_ML/Nhom04_Testing/Testing.xlsx', 'folmare', 'testing-workbook', 'xlsx'),
  ],
  bi9: [document('team-report', 'BI9 team analysis report', 'Data quality, modeling, competitive positioning, segmentation and churn analysis by team Tam ca trên Samba.', 'Ref/BI9/Tam ca trên Samba_NguyenThiPhuongThao_BI9_R01.pdf', 'bi9', 'team-report')],
  pensilia: [document('marketing-report', 'Digital marketing analysis report', 'Multi-platform data preparation, competitor benchmarking, customer insights and recommendations.', 'Ref/Marketing số/K244161808_Nguyễn Thị Phương Thảo.pdf', 'pensilia', 'marketing-report')],
  'circle-k': [
    document('mis-report', 'MIS improvement proposal', 'The team report proposing connected CRM, inventory and in-store experience improvements.', 'Ref/CircleK/K244161808_Nguyễn Thị Phương Thảo.pdf', 'circle-k', 'mis-report'),
    document('presentation', 'Project presentation', 'The Group 06 presentation of the proposed retail and supply-chain MIS.', 'Ref/CircleK/Group06_Slide.pdf', 'circle-k', 'presentation'),
  ],
  'training-center': [document('database-report', 'Database design & prototype report', 'Business rules, database design and the collaborative training-center management prototype.', 'Ref/Database/N5_FinalReport.pdf', 'training-center', 'database-report')],
  'bach-hoa-xanh': [
    document('testing-report', 'Black-box testing report', 'The individual Katalon Recorder testing project, results and observations.', 'Ref/Kiểm thử/K244161808_Nguyễn Thị Phương Thảo.pdf', 'bach-hoa-xanh', 'testing-report'),
    document('test-cases', 'Test scenarios, cases & execution', 'The original workbook linking scenarios, expected behavior and observed execution results.', 'Ref/Kiểm thử/Thiết kế test case và thực thi.xlsx', 'bach-hoa-xanh', 'test-cases', 'xlsx'),
  ],
  'blockchain-research': [document('published-paper', 'Published journal article', 'The co-authored HaUI journal paper on blockchain, AI, fraud detection and ESG.', 'VPBANK/Minhchung/03_Research_Publication.pdf', 'blockchain-research', 'published-paper')],
};

export const allDocuments = Object.entries(documentsByProject).flatMap(([project, documents]) => documents.map(doc => ({ ...doc, project })));
