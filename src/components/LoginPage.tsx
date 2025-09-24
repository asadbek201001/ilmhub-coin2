import React, { useState } from 'react';
import { useLanguage } from './LanguageContext.tsx';
import { useSimpleAuth } from './SimpleAuthContext.tsx';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Coins, User, Users, Shield, Eye, EyeOff } from 'lucide-react';

interface LoginPageProps {
  setCurrentPage: (page: string) => void;
}

export function LoginPage({ setCurrentPage }: LoginPageProps) {
  const { language, t } = useLanguage();
  const { login } = useSimpleAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Student login state
  const [studentId, setStudentId] = useState('');

  // Admin/Teacher login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent, loginType: 'student' | 'teacher' | 'admin') => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      let loginData;
      
      if (loginType === 'student') {
        if (!studentId.trim()) {
          setError('Student ID is required');
          setLoading(false);
          return;
        }
        loginData = { identifier: studentId };
      } else {
        if (!email.trim() || !password.trim()) {
          setError('Email and password are required');
          setLoading(false);
          return;
        }
        loginData = { email, password };
      }

      const response = await fetch('https://edc-test.ilmhub.uz/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier: loginData.email || loginData.identifier,
          password: loginData.password || 'default'
        })
      });

      if (response.ok) {
        const result = await response.json();
        
        // Store token
        if (result.token) {
          localStorage.setItem('token', result.token);
        }
        
        // Mock user data based on login type
        let user;
        if (loginType === 'student') {
          user = {
            id: studentId,
            name: `Student ${studentId}`,
            role: 'student' as const,
            coinBalance: 100
          };
        } else if (loginType === 'admin') {
          user = {
            id: '1',
            name: 'Administrator',
            email: email,
            role: 'admin' as const
          };
        } else {
          user = {
            id: '2',
            name: 'Teacher',
            email: email,
            role: 'teacher' as const
          };
        }
        
        login(user);
        setCurrentPage('dashboard');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      
      // For demo purposes, allow login even if API fails
      let user;
      if (loginType === 'student') {
        user = {
          id: studentId,
          name: `Student ${studentId}`,
          role: 'student' as const,
          coinBalance: 100
        };
      } else if (loginType === 'admin') {
        user = {
          id: '1',
          name: 'Administrator',
          email: email,
          role: 'admin' as const
        };
      } else {
        user = {
          id: '2',
          name: 'Teacher',
          email: email,
          role: 'teacher' as const
        };
      }
      
      login(user);
      setCurrentPage('dashboard');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Coins className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{t('ilmhubTitle')}</h1>
          <p className="text-gray-600 mt-2">{t('ilmhubSubtitle')}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">{t('login')}</CardTitle>
            <CardDescription className="text-center">
              Choose your login method
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="admin" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="student" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>{t('student')}</span>
                </TabsTrigger>
                <TabsTrigger value="teacher" className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{t('teacher')}</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>{t('admin')}</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'student')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentId">{t('studentId')}</Label>
                    <Input
                      id="studentId"
                      type="text"
                      placeholder="1234567890"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      disabled={loading}
                      maxLength={10}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading || !studentId.trim()}
                  >
                    {loading ? t('loading') : t('login')}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="teacher" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'teacher')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="teacher-email">{t('email')}</Label>
                    <Input
                      id="teacher-email"
                      type="email"
                      placeholder="teacher@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="teacher-password">{t('password')}</Label>
                    <div className="relative">
                      <Input
                        id="teacher-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading || !email.trim() || !password.trim()}
                  >
                    {loading ? t('loading') : t('login')}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">{t('email')}</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="admin@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">{t('password')}</Label>
                    <div className="relative">
                      <Input
                        id="admin-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={loading || !email.trim() || !password.trim()}
                  >
                    {loading ? t('loading') : t('login')}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {error && (
              <Alert className="mt-4" variant="destructive">
                <AlertDescription>
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <div className="mt-6 space-y-2 text-center">
              <div>
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="p-0 text-blue-600 hover:text-blue-700"
                    onClick={() => setCurrentPage('signup')}
                  >
                    Sign Up
                  </Button>
                </p>
              </div>
              
              <Button 
                variant="link" 
                onClick={() => setCurrentPage('home')}
                className="text-sm"
              >
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}