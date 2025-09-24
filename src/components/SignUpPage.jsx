import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useSimpleAuth } from './SimpleAuthContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Loader2, ArrowLeft, Eye, EyeOff } from 'lucide-react';

export function SignUpPage({ setCurrentPage }) {
  const { language, translations } = useLanguage();
  const { login } = useSimpleAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const t = translations[language];

  const validateForm = () => {
    const errors = {};
    
    if (!formData.username.trim()) {
      errors.username = t.usernameRequired || 'Username is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = t.emailRequired || 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = t.emailInvalid || 'Email is invalid';
    }
    
    if (!formData.password) {
      errors.password = t.passwordRequired || 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = t.passwordMinLength || 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = t.passwordsDoNotMatch || 'Passwords do not match';
    }
    
    if (!formData.firstName.trim()) {
      errors.firstName = t.firstNameRequired || 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      errors.lastName = t.lastNameRequired || 'Last name is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const registrationData = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName
      };

      const response = await fetch('https://edc-test.ilmhub.uz/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
      });

      if (response.ok) {
        const result = await response.json();
        
        // Store token if provided
        if (result.token) {
          localStorage.setItem('token', result.token);
        }
        
        // Auto login the user
        const user = {
          id: result.user?.id || Math.random().toString(36).substr(2, 9),
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          username: formData.username,
          role: result.user?.role || 'student',
          coinBalance: 0
        };
        
        login(user);
        setCurrentPage('dashboard');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      
      // For demo purposes, allow registration even if API fails
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        username: formData.username,
        role: 'student',
        coinBalance: 0
      };
      
      login(user);
      setCurrentPage('dashboard');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => setCurrentPage('login')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.backToLogin || 'Back to Login'}
          </Button>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {t.signUp || 'Sign Up'}
            </CardTitle>
            <CardDescription>
              {t.createAccount || 'Create your IlmHub Coin account'}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{t.firstName || 'First Name'}</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={formErrors.firstName ? 'border-red-500' : ''}
                    placeholder={t.enterFirstName || 'Enter first name'}
                    disabled={loading}
                  />
                  {formErrors.firstName && (
                    <p className="text-sm text-red-500">{formErrors.firstName}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName">{t.lastName || 'Last Name'}</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={formErrors.lastName ? 'border-red-500' : ''}
                    placeholder={t.enterLastName || 'Enter last name'}
                    disabled={loading}
                  />
                  {formErrors.lastName && (
                    <p className="text-sm text-red-500">{formErrors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">{t.username || 'Username'}</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleInputChange}
                  className={formErrors.username ? 'border-red-500' : ''}
                  placeholder={t.enterUsername || 'Enter username'}
                  disabled={loading}
                />
                {formErrors.username && (
                  <p className="text-sm text-red-500">{formErrors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{t.email || 'Email'}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={formErrors.email ? 'border-red-500' : ''}
                  placeholder={t.enterEmail || 'Enter email address'}
                  disabled={loading}
                />
                {formErrors.email && (
                  <p className="text-sm text-red-500">{formErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t.password || 'Password'}</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    className={formErrors.password ? 'border-red-500 pr-10' : 'pr-10'}
                    placeholder={t.enterPassword || 'Enter password'}
                    disabled={loading}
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
                {formErrors.password && (
                  <p className="text-sm text-red-500">{formErrors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{t.confirmPassword || 'Confirm Password'}</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={formErrors.confirmPassword ? 'border-red-500 pr-10' : 'pr-10'}
                    placeholder={t.confirmPasswordPlaceholder || 'Confirm your password'}
                    disabled={loading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                {formErrors.confirmPassword && (
                  <p className="text-sm text-red-500">{formErrors.confirmPassword}</p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t.signingUp || 'Signing Up...'}
                  </>
                ) : (
                  t.signUp || 'Sign Up'
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {t.alreadyHaveAccount || 'Already have an account?'}{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="p-0 text-blue-600 hover:text-blue-700"
                    onClick={() => setCurrentPage('login')}
                  >
                    {t.signIn || 'Sign In'}
                  </Button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}