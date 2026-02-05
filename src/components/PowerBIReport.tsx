import React from 'react';
import { PowerBIEmbed } from 'powerbi-client-react';
import { models } from 'powerbi-client';

interface PowerBIReportProps {
    embedUrl: string;
    accessToken: string;
    reportId: string;
    tokenType?: models.TokenType;
    cssClassName?: string;
}

const PowerBIReport: React.FC<PowerBIReportProps> = ({
    embedUrl,
    accessToken,
    reportId,
    tokenType = models.TokenType.Embed,
    cssClassName,
}) => {
    return (
        <div className={cssClassName}>
            <PowerBIEmbed
                embedConfig={{
                    type: 'report',
                    id: reportId,
                    embedUrl: embedUrl,
                    accessToken: accessToken,
                    tokenType: tokenType,
                    settings: {
                        panes: {
                            filters: {
                                expanded: false,
                                visible: true,
                            },
                            pageNavigation: {
                                visible: true,
                                position: models.PageNavigationPosition.Left,
                            },
                        },
                        background: models.BackgroundType.Transparent,
                    },
                }}
                eventHandlers={
                    new Map([
                        [
                            'loaded',
                            function () {
                                console.log('Report loaded');
                            },
                        ],
                        [
                            'rendered',
                            function () {
                                console.log('Report rendered');
                            },
                        ],
                        [
                            'error',
                            function (event) {
                                console.error(event?.detail);
                            },
                        ],
                    ])
                }
                cssClassName="h-full w-full"
                getEmbeddedComponent={(_embeddedReport) => {
                    console.log('Embedded report object available');
                }}
            />
        </div>
    );
};

export default PowerBIReport;
