import React from "react";
const _jsxFileName = "src/pages/Login.tsx";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";

// Available companies for user signup only
const companies = [
  "ABC Organization",
  "XYZ Company",
  "XXX Inc",
  "DEF Corporation", 
  "GHI Enterprises"
];

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [company, setCompany] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast({
        title: "Error",
        description: "Please enter both username and password",
        variant: "destructive",
      });
      return;
    }
    
    // Company is only needed for users, not for admin
    if (role === "user" && !company) {
      toast({
        title: "Error",
        description: "Please select your company",
        variant: "destructive",
      });
      return;
    }
    
    // In a real app, you would validate credentials against a server
    login(username, password, role, role === "user" ? company : undefined);
    
    toast({
      title: "Success",
      description: "You have successfully logged in",
    });
    
    // Redirect based on role
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    React.createElement(Layout, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}
      , React.createElement('div', { className: "flex justify-center items-center py-10"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 72}}
        , React.createElement(Card, { className: "w-full max-w-md" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 73}}
          , React.createElement(CardHeader, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 74}}
            , React.createElement(CardTitle, { className: "text-2xl text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 75}}, "Login")
            , React.createElement(CardDescription, { className: "text-center", __self: this, __source: {fileName: _jsxFileName, lineNumber: 76}}, "Enter your credentials to access your account"

            )
          )
          , React.createElement(CardContent, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}
            , React.createElement('form', { onSubmit: handleSubmit, className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}}
              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 82}}
                , React.createElement(Label, { htmlFor: "username", __self: this, __source: {fileName: _jsxFileName, lineNumber: 83}}, "Username")
                , React.createElement(Input, {
                  id: "username",
                  value: username,
                  onChange: (e) => setUsername(e.target.value),
                  placeholder: "Enter your username"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 84}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 92}}
                , React.createElement(Label, { htmlFor: "password", __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}, "Password")
                , React.createElement(Input, {
                  id: "password",
                  type: "password",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  placeholder: "Enter your password"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}
                )
              )

              , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 103}}
                , React.createElement(Label, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}, "Login as" )
                , React.createElement(RadioGroup, {
                  value: role,
                  onValueChange: (value) => setRole(value ),
                  className: "flex space-x-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 105}}

                  , React.createElement('div', { className: "flex items-center space-x-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 110}}
                    , React.createElement(RadioGroupItem, { value: "user", id: "user", __self: this, __source: {fileName: _jsxFileName, lineNumber: 111}} )
                    , React.createElement(Label, { htmlFor: "user", __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}, "User")
                  )
                  , React.createElement('div', { className: "flex items-center space-x-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}
                    , React.createElement(RadioGroupItem, { value: "admin", id: "admin", __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}} )
                    , React.createElement(Label, { htmlFor: "admin", __self: this, __source: {fileName: _jsxFileName, lineNumber: 116}}, "Admin")
                  )
                )
              )

              , role === "user" && (
                React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 122}}
                  , React.createElement(Label, { htmlFor: "userCompany", __self: this, __source: {fileName: _jsxFileName, lineNumber: 123}}, "Company")
                  , React.createElement(Select, { value: company, onValueChange: setCompany, __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}}
                    , React.createElement(SelectTrigger, { id: "userCompany", __self: this, __source: {fileName: _jsxFileName, lineNumber: 125}}
                      , React.createElement(SelectValue, { placeholder: "Select your company"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 126}} )
                    )
                    , React.createElement(SelectContent, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 128}}
                      , companies.map((companyName) => (
                        React.createElement(SelectItem, { key: companyName, value: companyName, __self: this, __source: {fileName: _jsxFileName, lineNumber: 130}}
                          , companyName
                        )
                      ))
                    )
                  )
                )
              )

              , React.createElement(Button, { type: "submit", className: "w-full", __self: this, __source: {fileName: _jsxFileName, lineNumber: 139}}, "Login"

              )

              , React.createElement('div', { className: "text-center text-sm" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 143}}, "Don't have an account?"
                   , " "
                , React.createElement(Link, { to: "/signup", className: "text-primary hover:underline" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 145}}, "Sign up"

                )
              )
            )
          )
        )
      )
    )
  );
};

export default Login;
