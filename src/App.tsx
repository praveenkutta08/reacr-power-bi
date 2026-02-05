import { useState, useEffect } from 'react';
import PowerBIReport from './components/PowerBIReport';
import { fetchReportDetails } from './services/powerBiService';
import { models } from 'powerbi-client';
import './App.css';

function App() {
  const [showReport, setShowReport] = useState(false);
  const [reportConfig, setReportConfig] = useState<{
    embedUrl: string;
    accessToken: string;
    reportId: string;
    tokenType: models.TokenType;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // User provided credentials
  const ACCESS_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IlBjWDk4R1g0MjBUMVg2c0JEa3poUW1xZ3dNVSIsImtpZCI6IlBjWDk4R1g0MjBUMVg2c0JEa3poUW1xZ3dNVSJ9.eyJhdWQiOiJodHRwczovL2FuYWx5c2lzLndpbmRvd3MubmV0L3Bvd2VyYmkvYXBpIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvMGEyZmQ2Y2YtZTIwMi00Yjc3LTgzZDctZWQ5NjZmOTUzMGY5LyIsImlhdCI6MTc3MDI1MTY0NywibmJmIjoxNzcwMjUxNjQ3LCJleHAiOjE3NzAyNTcyNzksImFjY3QiOjAsImFjciI6IjEiLCJhaW8iOiJBYVFBVy84YkFBQUFPVVczN09vakY2bUEzTGVsRWJhRGEzVUdHNS91bml1Y3hXYjBuS0JIaTd5d3NkM1U1Y3JHUkdCdmM5dzFRWER1azhrMVUwQytEaURJWXBETFpqR25HUFJ1cUQzYmxBNjdpMnAvNkg1Wjk3cUhROVd2U2NSbU1ER21VMGdYcGlPWGZDbGZ2ZHBlck5QQTJoU2xPS2hRcmd1akhhYkxLWVJFZ0M0M0RYcGlNenoyb3dvU0UvSVRaWjI1VTFacFdWOHBBYkNiVlQ5a3BXTzZVcWM0RU1qMkdBPT0iLCJhbXIiOlsicHdkIiwibWZhIl0sImFwcGlkIjoiODcxYzAxMGYtNWU2MS00ZmIxLTgzYWMtOTg2MTBhN2U5MTEwIiwiYXBwaWRhY3IiOiIyIiwiZmFtaWx5X25hbWUiOiJOYW5qYXBwYW4iLCJnaXZlbl9uYW1lIjoiUHJhdmVlbiBLdW1hciIsImlkdHlwIjoidXNlciIsImlwYWRkciI6IjIwNS4yNTQuMTYzLjEzNSIsIm5hbWUiOiJQcmF2ZWVuIEt1bWFyIE5hbmphcHBhbiIsIm9pZCI6ImIzOGJiMjJiLTAzY2UtNDk5OC05ZjE0LTZlZWQ5Y2U5M2UyYyIsInB1aWQiOiIxMDAzMjAwNTg5RTJDM0M4IiwicmgiOiIxLkFYd0F6OVl2Q2dMaWQwdUQxLTJXYjVVdy1Ra0FBQUFBQUFBQXdBQUFBQUFBQUFETUFGVjhBQS4iLCJzY3AiOiJ1c2VyX2ltcGVyc29uYXRpb24iLCJzaWQiOiIwMDEzZGUwYS00M2RmLWMwOGMtZTI4NC1lOTE2MjY2YWYyODEiLCJzaWduaW5fc3RhdGUiOlsia21zaSJdLCJzdWIiOiJUS1E4eExIczBMYzJDN09yWlB4RWZkZVh1MF9rTVhYcG1oOURYZ05yNGt3IiwidGlkIjoiMGEyZmQ2Y2YtZTIwMi00Yjc3LTgzZDctZWQ5NjZmOTUzMGY5IiwidW5pcXVlX25hbWUiOiJwbmFuamFwcGFuQHZlc3BlcmVuZXJneS5jb20iLCJ1cG4iOiJwbmFuamFwcGFuQHZlc3BlcmVuZXJneS5jb20iLCJ1dGkiOiJucy1xbzV0OGZVQ1lHTTVQUENVUEFBIiwidmVyIjoiMS4wIiwid2lkcyI6WyJiNzlmYmY0ZC0zZWY5LTQ2ODktODE0My03NmIxOTRlODU1MDkiXSwieG1zX2FjdF9mY3QiOiI1IDMiLCJ4bXNfZnRkIjoiMHVudkNGb0tRWTJfblpNZUdrbERCeXBfNUl5dXYzbExsNUtLaHcteDRmUUJkWE4zWlhOME15MWtjMjF6IiwieG1zX2lkcmVsIjoiMSAxNiIsInhtc19zdWJfZmN0IjoiMyAxMCJ9.MmBPjP_ScFiajgrist9_xgP9geANP6_rQm2V0qnZONuTY345Ab6aEir1-35ckyqkSO6ZnVXwx3M_dcUKwDO-FFI6RWJm-vPYVdXyqkxz9AUa2mlUEDikUkgZ9_aqmn1A4WuwoAK_gHWhlBANQ4cpWIKDKXKaCb3yw5xeKMsSkaDTDqPiRsmi0YmonNvEUc3v9ie5FoiO-CzKahHHCn3D4Kv7uDUtoZgIdMxzuKmJdF0QbJ_M_TehdVYZ7dA5EgRuWM774LDkaLsxP2lM0AWH2hiMsY5EvQJXSdIkBQxQNFpmNs4P9L7b_kJ0nlVCI62GPZZBjoxPHb1dg-M69FeV_A';
  const REPORT_ID = 'f05d875e-bfe5-41a3-a5cb-c81402dcf877';

  useEffect(() => {
    // Reset config when the showReport toggle changes
    if (!showReport) {
      setReportConfig(null);
      setError(null);
      return;
    }

    if (showReport && !reportConfig) {
      const loadReport = async () => {
        setIsLoading(true);
        setError(null);
        try {
          // Use the service to get the valid Embed URL
          const details = await fetchReportDetails(ACCESS_TOKEN, REPORT_ID);

          setReportConfig({
            embedUrl: details.embedUrl,
            accessToken: ACCESS_TOKEN,
            reportId: details.id,
            // Important: Use Aad for user tokens, Embed for capacity tokens
            tokenType: models.TokenType.Aad,
          });
        } catch (err: any) {
          console.error("Failed to load report", err);
          setError(err.message || "Failed to load report configuration");
        } finally {
          setIsLoading(false);
        }
      };

      loadReport();
    }
  }, [showReport, reportConfig]);

  return (
    <div className="app-container">
      <h1>Power BI React Integration</h1>

      <div className="controls">
        <button onClick={() => setShowReport(!showReport)}>
          {showReport ? 'Hide Report' : 'Show Report'}
        </button>
      </div>

      {showReport ? (
        <div className="report-container">
          {isLoading && <p>Loading report configuration...</p>}
          {error && <p className="error-message">Error: {error}</p>}

          {reportConfig && !isLoading && (
            <PowerBIReport
              embedUrl={reportConfig.embedUrl}
              accessToken={reportConfig.accessToken}
              reportId={reportConfig.reportId}
              tokenType={reportConfig.tokenType}
              cssClassName="powerbi-report"
            />
          )}
        </div>
      ) : (
        <div className="placeholder-content">
          <p>Click "Show Report" to load the Power BI Embed component.</p>
        </div>
      )}
    </div>
  );
}

export default App;
