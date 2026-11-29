param([Parameter(Mandatory=$true)][string]$Manifest)
$ErrorActionPreference = 'Stop'
$jobs = Get-Content -LiteralPath $Manifest -Raw -Encoding UTF8 | ConvertFrom-Json
$wordApp = $null
$excelApp = $null
$powerPointApp = $null
try {
    foreach ($job in $jobs) {
        Write-Output ('Exporting ' + $job.title + ' ...')
        switch ($job.format) {
            'docx' {
                if ($null -eq $wordApp) {
                    $wordApp = New-Object -ComObject Word.Application
                    $wordApp.Visible = $false
                    $wordApp.DisplayAlerts = 0
                    $wordApp.AutomationSecurity = 3
                }
                $document = $null
                try {
                    $document = $wordApp.Documents.Open($job.source, $false, $true, $false)
                    $document.ExportAsFixedFormat($job.output, 17)
                } finally { if ($null -ne $document) { $document.Close(0); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($document) } }
            }
            'pptx' {
                if ($null -eq $powerPointApp) {
                    $powerPointApp = New-Object -ComObject PowerPoint.Application
                    $powerPointApp.AutomationSecurity = 3
                }
                $presentation = $null
                try {
                    $presentation = $powerPointApp.Presentations.Open($job.source, -1, 0, 0)
                    $presentation.SaveAs($job.output, 32)
                } finally { if ($null -ne $presentation) { $presentation.Close(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($presentation) } }
            }
            'xlsx' {
                if ($null -eq $excelApp) {
                    $excelApp = New-Object -ComObject Excel.Application
                    $excelApp.Visible = $false
                    $excelApp.DisplayAlerts = $false
                    $excelApp.EnableEvents = $false
                    $excelApp.AutomationSecurity = 3
                }
                $workbook = $null
                try {
                    $workbook = $excelApp.Workbooks.Open($job.source, 0, $true)
                    foreach ($sheet in $workbook.Worksheets) {
                        if ($sheet.UsedRange.Cells.Count -gt 1) {
                            # Very wide analysis sheets otherwise print at a tiny
                            # scale. Reflow this read-only export, not the XLSX.
                            $usedRange = $sheet.UsedRange
                            if ($usedRange.Width -gt 1200) {
                                $widthRatio = 1000.0 / $usedRange.Width
                                $usedRange.Font.Size = 10
                                $usedRange.WrapText = $true
                                foreach ($column in $usedRange.Columns) {
                                    $column.ColumnWidth = [Math]::Max(6.0, [Math]::Min(50.0, $column.ColumnWidth * $widthRatio))
                                }
                                $usedRange.Rows.AutoFit() | Out-Null
                            }
                            $sheet.PageSetup.Orientation = 2
                            $sheet.PageSetup.PaperSize = 9
                            $sheet.PageSetup.Zoom = $false
                            $sheet.PageSetup.FitToPagesWide = 1
                            $sheet.PageSetup.FitToPagesTall = $false
                            $sheet.PageSetup.PrintTitleRows = '$1:$1'
                            $sheet.PageSetup.PrintArea = $sheet.UsedRange.Address()
                            $sheet.PageSetup.LeftMargin = $excelApp.InchesToPoints(0.25)
                            $sheet.PageSetup.RightMargin = $excelApp.InchesToPoints(0.25)
                            $sheet.PageSetup.CenterHeader = $sheet.Name
                        }
                    }
                    $workbook.ExportAsFixedFormat(0, $job.output)
                } finally { if ($null -ne $workbook) { $workbook.Close($false); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($workbook) } }
            }
            default { throw ('Unsupported Office format: ' + $job.format) }
        }
        Write-Output ('Exported: ' + $job.output)
    }
} finally {
    if ($null -ne $wordApp) { $wordApp.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($wordApp) }
    if ($null -ne $excelApp) { $excelApp.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($excelApp) }
    if ($null -ne $powerPointApp) { $powerPointApp.Quit(); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($powerPointApp) }
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}
