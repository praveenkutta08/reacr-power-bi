/**
 * Fetches the report details from Power BI REST API.
 * Uses the 'myorg' scope. If the report is in a group/workspace, 
 * you might need to use `groups/{groupId}/reports/{reportId}`.
 */
export const fetchReportDetails = async (accessToken: string, reportId: string) => {
    try {
        const response = await fetch(`https://api.powerbi.com/v1.0/myorg/reports/${reportId}`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch report details: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching Power BI report details:", error);
        throw error;
    }
};
