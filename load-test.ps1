# Load Test Script for tsTPPrime Microservices
# Tests all backend services with maximum concurrent requests

$services = @{
    "Finance" = "http://localhost:8080"
    "HRMS" = "http://localhost:8081"
    "Legal" = "http://localhost:8082"
    "ProjectManagement" = "http://localhost:8083"
    "Timesheet" = "http://localhost:8084"
}

$endpoints = @(
    "/api/health",
    "/api/status",
    "/actuator/health"
)

$maxConcurrentRequests = 1000
$totalRequests = 5000
$duration = 60  # seconds

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "tsTPPrime Load Test - Maximum Load" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Max Concurrent Requests: $maxConcurrentRequests" -ForegroundColor Yellow
Write-Host "Total Requests: $totalRequests" -ForegroundColor Yellow
Write-Host "Duration: $duration seconds" -ForegroundColor Yellow
Write-Host ""

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Write-Host "Test Started: $timestamp" -ForegroundColor Green

$results = @{}
$startTime = Get-Date

# Create job batches for concurrent execution
$jobCount = 0
$batchSize = $maxConcurrentRequests

for ($i = 0; $i -lt $totalRequests; $i += $batchSize) {
    $batch = $batchSize
    if (($i + $batchSize) -gt $totalRequests) {
        $batch = $totalRequests - $i
    }
    
    Write-Host "Batch $($jobCount + 1): Sending $batch requests..." -ForegroundColor Cyan
    
    # Run concurrent requests in parallel using PowerShell jobs
    $jobs = @()
    
    for ($j = 0; $j -lt $batch; $j++) {
        # Select random service and endpoint
        $serviceKey = ($services.Keys | Get-Random)
        $endpoint = $endpoints | Get-Random
        $url = $services[$serviceKey] + $endpoint
        
        $job = Start-Job -ScriptBlock {
            param($url, $service, $endpoint)
            
            try {
                $sw = [System.Diagnostics.Stopwatch]::StartNew()
                $response = Invoke-WebRequest -Uri $url -Method GET -TimeoutSec 30 -ErrorAction SilentlyContinue
                $sw.Stop()
                
                return @{
                    Service = $service
                    Endpoint = $endpoint
                    Status = $response.StatusCode
                    Time = $sw.ElapsedMilliseconds
                    Success = $true
                }
            } catch {
                return @{
                    Service = $service
                    Endpoint = $endpoint
                    Status = "Error"
                    Time = 0
                    Success = $false
                    Error = $_.Exception.Message
                }
            }
        } -ArgumentList $url, $serviceKey, $endpoint
        
        $jobs += $job
    }
    
    # Wait for all jobs in batch to complete
    $batchResults = Wait-Job -Job $jobs | Receive-Job
    Remove-Job -Job $jobs
    
    # Process results
    foreach ($result in $batchResults) {
        $key = "$($result.Service)-$($result.Endpoint)"
        
        if (-not $results[$key]) {
            $results[$key] = @{
                Total = 0
                Success = 0
                Failed = 0
                TotalTime = 0
                MinTime = [int]::MaxValue
                MaxTime = 0
            }
        }
        
        $results[$key].Total++
        if ($result.Success) {
            $results[$key].Success++
            $results[$key].TotalTime += $result.Time
            $results[$key].MinTime = [Math]::Min($results[$key].MinTime, $result.Time)
            $results[$key].MaxTime = [Math]::Max($results[$key].MaxTime, $result.Time)
        } else {
            $results[$key].Failed++
        }
    }
    
    $jobCount++
}

$endTime = Get-Date
$totalDuration = ($endTime - $startTime).TotalSeconds

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Load Test Results" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total Duration: $($totalDuration.ToString('F2')) seconds" -ForegroundColor Green
Write-Host ""

$totalRequests = 0
$totalSuccess = 0
$totalFailed = 0
$totalTime = 0

foreach ($serviceEndpoint in ($results.Keys | Sort-Object)) {
    $data = $results[$serviceEndpoint]
    $avgTime = if ($data.Success -gt 0) { [int]($data.TotalTime / $data.Success) } else { 0 }
    $successRate = if ($data.Total -gt 0) { [int](($data.Success / $data.Total) * 100) } else { 0 }
    
    Write-Host "$serviceEndpoint" -ForegroundColor Yellow
    Write-Host "  Total: $($data.Total) | Success: $($data.Success) | Failed: $($data.Failed) | Success Rate: $successRate%" -ForegroundColor White
    Write-Host "  Avg Time: ${avgTime}ms | Min: $($data.MinTime)ms | Max: $($data.MaxTime)ms" -ForegroundColor White
    Write-Host ""
    
    $totalRequests += $data.Total
    $totalSuccess += $data.Success
    $totalFailed += $data.Failed
    $totalTime += $data.TotalTime
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary Statistics" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Total Requests Sent: $totalRequests" -ForegroundColor Green
Write-Host "Successful: $totalSuccess ($([int](($totalSuccess / $totalRequests) * 100))%)" -ForegroundColor Green
Write-Host "Failed: $totalFailed" -ForegroundColor Red
Write-Host "Average Response Time: $([int]($totalTime / $totalSuccess))ms" -ForegroundColor Cyan
Write-Host "Requests per Second: $([int]($totalRequests / $totalDuration))" -ForegroundColor Cyan
Write-Host ""

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Write-Host "Test Completed: $timestamp" -ForegroundColor Green
