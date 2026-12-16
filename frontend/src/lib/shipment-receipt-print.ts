export const shipmentReceiptPrintStyles = `
*{box-sizing:border-box;margin:0;padding:0;font-family:Arial,sans-serif;}
body{background:#fff;padding:0;margin:0;}
.receipt{box-sizing:border-box;width:190mm;height:98.5mm;margin:0 auto;background:#fff;border:1.5px solid #000;overflow:hidden;break-inside:avoid;page-break-inside:avoid;}
table{width:100%;height:100%;border-collapse:collapse;table-layout:fixed;}
td{border:1px solid #000;padding:3px;vertical-align:top;font-size:11px;}
.company{text-align:center;font-size:20px;font-weight:bold;font-family:"Times New Roman",serif;margin-bottom:2px;}
.sub{text-align:center;font-size:9px;line-height:1.25;}
.bold{font-weight:bold;}
.center{text-align:center;}
.copy-box{text-align:center;font-size:16px;font-weight:bold;vertical-align:middle;height:18mm;}
.terms{font-size:9px;line-height:1.25;}
.sign{height:18mm;text-align:center;vertical-align:bottom;padding-bottom:4px;font-size:10px;}
.charges td{height:22mm;}
.pdf-scale{width:210mm;margin:0 auto;}
@page{size:A4 portrait;margin:0;}
@media print{
  html,body{box-sizing:border-box;width:100%;height:auto;overflow:hidden;background:#fff;padding:0;margin:0;}
  .pdf-scale{display:grid;grid-template-rows:repeat(3,98.5mm);box-sizing:border-box;width:190mm;height:295.5mm;margin:0 auto;overflow:hidden;break-inside:avoid;page-break-inside:avoid;}
  .receipt{margin:0 auto;break-inside:avoid;page-break-inside:avoid;}
  .receipt:last-child{page-break-after:avoid;break-after:avoid;}
}
@media not print{body{padding:0;margin:0;}}
`;
