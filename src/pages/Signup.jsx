import React from "react";
const _jsxFileName = "src/pages/Signup.tsx";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";

// Available companies
const companies = [
  "ABC Organization",
  "XYZ Company",
  "XXX Inc",
  "DEF Corporation",
  "GHI Enterprises"
];

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [company, setCompany] = useState("");
  
  const { signup, users } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!username || !email || !password || !confirmPassword || !company) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    
    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }
    
    // Check if username already exists
    if (users.some(user => user.username === username)) {
      toast({
        title: "Error",
        description: "Username already exists",
        variant: "destructive",
      });
      return;
    }
    
    // In a real app, you would validate email format, password strength, etc.
    
    signup(username, email, password, company);
    
    toast({
      title: "Success",
      description: "Your account has been created and you are now logged in",
    });
    
    navigate("/dashboard");
  };

  return (
    React.createElement(Layout, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 77}}
      , React.createElement('div', { className: "flex justify-center items-center py-10"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}
        , React.createElement(Card, { className: "w-full max-w-md" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}
          , React.createElement(CardHeader, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}
            , React.createElement(CardTitle, { className: "text-2xl text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}, "Create an Account"  )
            , React.createElement(CardDescription, { className: "text-center", __self: this, __source: {fileName: _jsxFileName, lineNumber: 82}}, "Sign up to start submitting and tracking feedback"

            )
          )
          , React.createElement(CardContent, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 86}}
            , React.createElement('form', { onSubmit: handleSubmit, className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}}
              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}}
                , React.createElement(Label, { htmlFor: "username", __self: this, __source: {fileName: _jsxFileName, lineNumber: 89}}, "Username")
                , React.createElement(Input, {
                  id: "username",
                  value: username,
                  onChange: (e) => setUsername(e.target.value),
                  placeholder: "Enter a username"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 90}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 98}}
                , React.createElement(Label, { htmlFor: "email", __self: this, __source: {fileName: _jsxFileName, lineNumber: 99}}, "Email")
                , React.createElement(Input, {
                  id: "email",
                  type: "email",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  placeholder: "Enter your email"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 100}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 109}}
                , React.createElement(Label, { htmlFor: "password", __self: this, __source: {fileName: _jsxFileName, lineNumber: 110}}, "Password")
                , React.createElement(Input, {
                  id: "password",
                  type: "password",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  placeholder: "Create a password"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 111}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 120}}
                , React.createElement(Label, { htmlFor: "confirmPassword", __self: this, __source: {fileName: _jsxFileName, lineNumber: 121}}, "Confirm Password" )
                , React.createElement(Input, {
                  id: "confirmPassword",
                  type: "password",
                  value: confirmPassword,
                  onChange: (e) => setConfirmPassword(e.target.value),
                  placeholder: "Confirm your password"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 122}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 131}}
                , React.createElement(Label, { htmlFor: "company", __self: this, __source: {fileName: _jsxFileName, lineNumber: 132}}, "Company")
                , React.createElement(Select, { value: company, onValueChange: setCompany, __self: this, __source: {fileName: _jsxFileName, lineNumber: 133}}
                  , React.createElement(SelectTrigger, { id: "company", __self: this, __source: {fileName: _jsxFileName, lineNumber: 134}}
                    , React.createElement(SelectValue, { placeholder: "Select your company"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 135}} )
                  )
                  , React.createElement(SelectContent, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 137}}
                    , companies.map((companyName) => (
                      React.createElement(SelectItem, { key: companyName, value: companyName, __self: this, __source: {fileName: _jsxFileName, lineNumber: 139}}
                        , companyName
                      )
                    ))
                  )
                )
              )

              , React.createElement(Button, { type: "submit", className: "w-full", __self: this, __source: {fileName: _jsxFileName, lineNumber: 147}}, "Sign Up"

              )

              , React.createElement('div', { className: "text-center text-sm" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 151}}, "Already have an account?"
                   , " "
                , React.createElement(Link, { to: "/login", className: "text-primary hover:underline" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 153}}, "Login"

                )
              )
            )
          )
        )
      )
    )
  );
};

export default Signup;
