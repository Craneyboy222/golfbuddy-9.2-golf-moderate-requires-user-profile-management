import React from 'react';
import { Timeline as MuiTimeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@material-ui/lab';

interface TimelineEntry {
  date: string;
  content: JSX.Element | string;
}

const Timeline: React.FC<{ entries: TimelineEntry[] }> = ({ entries }) => {
  return (
    <MuiTimeline>
      {entries.map((entry, index) => (
        <TimelineItem key={index}>
          <TimelineSeparator>
            <TimelineDot />
            {index < entries.length - 1 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent>
            <strong>{entry.date}</strong>
            <div>{entry.content}</div>
          </TimelineContent>
        </TimelineItem>
      ))}
    </MuiTimeline>
  );
};

export default Timeline;
