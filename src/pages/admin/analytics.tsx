import React from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Typography, CircularProgress } from '@material-ui/core';
import { AnalyticsChart } from '../../components/AnalyticsChart';

const fetchAnalyticsData = async () => {
  const { data } = await axios.get('/api/admin/analytics');
  return data;
};

const AdminAnalytics: React.FC = () => {
  const { data, error, isLoading } = useQuery('adminAnalytics', fetchAnalyticsData);

  if (isLoading) return <CircularProgress aria-label="Loading analytics data" />;
  if (error) return <Typography color="error">Failed to load analytics data</Typography>;

  return (
    <div>
      <Typography variant="h4">Analytics</Typography>
      <AnalyticsChart data={data} />
    </div>
  );
};

export default AdminAnalytics;