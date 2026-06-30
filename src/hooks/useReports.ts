import { useState, useEffect } from 'react';
import { Report, ReportStatus } from '../types';
import { mockReports } from '../data/mockReports';

const STORAGE_KEY = 'abuja_direct_reports';

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved reports', e);
        setReports(mockReports);
      }
    } else {
      setReports(mockReports);
    }
  }, []);

  const saveReports = (newReports: Report[]) => {
    setReports(newReports);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newReports));
  };

  const addReport = (report: Omit<Report, 'id' | 'createdAt' | 'status' | 'upvotes'>) => {
    const newReport: Report = {
      ...report,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'Submitted',
      upvotes: 0,
    };
    const updated = [newReport, ...reports];
    saveReports(updated);
    return newReport;
  };

  const upvoteReport = (id: string) => {
    const updated = reports.map((r) =>
      r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r
    );
    saveReports(updated);
  };

  const updateStatus = (id: string, status: ReportStatus) => {
    const updated = reports.map((r) =>
      r.id === id ? { ...r, status } : r
    );
    saveReports(updated);
  };

  return {
    reports,
    addReport,
    upvoteReport,
    updateStatus,
  };
};
