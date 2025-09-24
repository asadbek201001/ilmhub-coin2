import React, { useState } from 'react';
import { useLanguage } from './LanguageContext.jsx';
import { useSimpleAuth } from './SimpleAuthContext.jsx';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Alert, AlertDescription } from './ui/alert.jsx';
import { Coins, User, Users, Shield, Wifi, Eye, EyeOff } from 'lucide-react';

export function LoginPage({ setCurrentPage }) {
  const { language, translations } = useLanguage();
  const { login } = useSimpleAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Student login state
  const [studentId, setStudentId] = useState('');

  // Admin/Teacher login state
  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('admin1234');
  const [showPassword, setShowPassword] = useState(false);
  const [testResult, setTestResult] = useState('');

  const t = translations[language];

  const testConnection = async () => {
    try {
      setTestResult('Testing API connection...');
      const response = await fetch('https://edc-test.ilmhub.uz/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier: 'test@example.com',
          password: 'test123'
        })
      });
      
      if (response.ok) {
        setTestResult(`✅ API connection successful: ${response.status}`);
      } else {
        const errorData = await response.text();
        setTestResult(`❌ API responded with: ${response.status} ${response.statusText}\n${errorData}`);
      }
    } catch (error) {
      setTestResult(`❌ Connection failed: ${error.message}`);
    }
  };

  const handleLogin = async (e, loginType) => {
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
            role: 'student',
            coinBalance: 100
          };
        } else if (loginType === 'admin') {
          user = {
            id: 1,
            name: 'Administrator',
            email: email,
            role: 'admin'
          };
        } else {
          user = {
            id: 2,
            name: 'Teacher',
            email: email,
            role: 'teacher'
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
          role: 'student',
          coinBalance: 100
        };
      } else if (loginType === 'admin') {
        user = {
          id: 1,
          name: 'Administrator',
          email: email,
          role: 'admin'
        };
      } else {
        user = {
          id: 2,
          name: 'Teacher',
          email: email,
          role: 'teacher'
        };
      }
      
      login(user);
      setCurrentPage('dashboard');
    }
    
    setLoading(false);
  };

  const handleTabChange = (value) => {
    setError(null);
    setTestResult('');
    // Set default credentials based on selected tab
    if (value === 'admin') {
      setEmail('admin@gmail.com');
      setPassword('admin1234');
    } else if (value === 'teacher') {
      setEmail('teacher@gmail.com');
      setPassword('teacher1234');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Coins className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{t.ilmhubTitle || 'IlmHub Coin'}</h1>
          <p className="text-gray-600 mt-2">{t.ilmhubSubtitle || 'Educational Reward System'}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">{t.login || 'Login'}</CardTitle>
            <CardDescription className="text-center">
              {t.loginDescription || 'Choose your login method'}
            </CardDescription>
            <div className="bg-blue-50 p-3 rounded-md text-sm space-y-2">
              <p className="font-medium text-blue-800">Demo Credentials:</p>
              <p className="text-blue-700">Admin: admin@gmail.com / admin1234</p>
              <p className="text-blue-700">Teacher: teacher@gmail.com / teacher1234</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={testConnection}
                  className="flex items-center space-x-1"
                >
                  <Wifi className="h-3 w-3" />
                  <span>Test API Connection</span>
                </Button>
              </div>
              {testResult && (
                <pre className="text-xs bg-white p-2 rounded border whitespace-pre-wrap max-h-40 overflow-y-auto">
                  {testResult}
                </pre>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="admin" className="w-full" onValueChange={handleTabChange}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="student" className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>{t.student || 'Student'}</span>
                </TabsTrigger>
                <TabsTrigger value="teacher" className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{t.teacher || 'Teacher'}</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>{t.admin || 'Admin'}</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="student" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'student')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentId">{t.studentId || 'Student ID'}</Label>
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
                    {loading ? (t.loading || 'Loading...') : (t.login || 'Login')}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="teacher" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'teacher')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="teacher-email">{t.email || 'Email'}</Label>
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
                    <Label htmlFor="teacher-password">{t.password || 'Password'}</Label>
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
                    {loading ? (t.loading || 'Loading...') : (t.login || 'Login')}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4 mt-6">
                <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">{t.email || 'Email'}</Label>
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
                    <Label htmlFor="admin-password">{t.password || 'Password'}</Label>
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
                    {loading ? (t.loading || 'Loading...') : (t.login || 'Login')}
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
                  {t.dontHaveAccount || "Don't have an account?"}{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="p-0 text-blue-600 hover:text-blue-700"
                    onClick={() => setCurrentPage('signup')}
                  >
                    {t.signUp || 'Sign Up'}
                  </Button>
                </p>
              </div>
              
              <Button 
                variant="link" 
                onClick={() => setCurrentPage('home')}
                className="text-sm"
              >
                {t.backToHome || 'Back to Home'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}