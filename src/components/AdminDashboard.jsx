import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext.jsx';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import { fetchAllTeachers } from '../store/slices/teacherSlice.js';
import { fetchAllItems } from '../store/slices/itemSlice.js';
import { fetchAllStudents } from '../store/slices/studentSlice.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Alert, AlertDescription } from './ui/alert.jsx';
import { AdminOverview } from './admin/AdminOverview.jsx';
import { AdminTeachers } from './admin/AdminTeachers.jsx';
import { AdminItems } from './admin/AdminItems.jsx';
import { AdminStudents } from './admin/AdminStudents.jsx';
import { BarChart3, Users, Package, GraduationCap, Loader2 } from 'lucide-react';

export function AdminDashboard() {
  const { t } = useLanguage();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { teachers, loading: teachersLoading } = useAppSelector(state => state.teachers);
  const { items, loading: itemsLoading } = useAppSelector(state => state.items);
  const { students, loading: studentsLoading } = useAppSelector(state => state.students);
  
  const [activeTab, setActiveTab] = useState('overview');
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);

  useEffect(() => {
    // Load initial data when component mounts
    const loadInitialData = async () => {
      try {
        await Promise.all([
          dispatch(fetchAllTeachers()),
          dispatch(fetchAllItems()),
          dispatch(fetchAllStudents())
        ]);
        setInitialDataLoaded(true);
      } catch (error) {
        console.error('Failed to load initial data:', error);
        setInitialDataLoaded(true); // Still set to true to stop loading state
      }
    };

    if (!initialDataLoaded) {
      loadInitialData();
    }
  }, [dispatch, initialDataLoaded]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="p-8 text-center">
        <Alert variant="destructive">
          <AlertDescription>Access denied. Admin privileges required.</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Show loading state while initial data is being fetched
  if (!initialDataLoaded && (teachersLoading || itemsLoading || studentsLoading)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-muted-foreground">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('welcomeAdmin')}, {user.name}
          </h1>
          <p className="text-muted-foreground">{t('dashboard')} - Complete system management</p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="teachers" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>{t('teachers')}</span>
            </TabsTrigger>
            <TabsTrigger value="items" className="flex items-center space-x-2">
              <Package className="h-4 w-4" />
              <span>{t('items')}</span>
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center space-x-2">
              <GraduationCap className="h-4 w-4" />
              <span>{t('students')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <AdminOverview 
              teachers={teachers}
              items={items}
              students={students}
            />
          </TabsContent>

          {/* Teachers Tab */}
          <TabsContent value="teachers">
            <AdminTeachers />
          </TabsContent>

          {/* Items Tab */}
          <TabsContent value="items">
            <AdminItems />
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students">
            <AdminStudents />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}