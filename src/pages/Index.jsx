import React from "react";
const _jsxFileName = "src/pages/Index.tsx";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import Layout from "@/components/layout/Layout";
import { BadgeAlert, BadgeCheck, BadgeInfo, MessageSquare, Clock } from "lucide-react";

const Index = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    React.createElement(Layout, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 13}}
      , React.createElement('div', { className: "py-12", __self: this, __source: {fileName: _jsxFileName, lineNumber: 14}}
        , React.createElement('div', { className: "max-w-4xl mx-auto text-center"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 15}}
          , React.createElement('h1', { className: "text-4xl font-bold tracking-tight sm:text-5xl mb-6"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 16}}, "Welcome to Feedback Hub"

          )
          , React.createElement('p', { className: "text-xl text-gray-600 mb-12"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 19}}, "A simple and effective way to manage feedback across your organization"

          )

          , isAuthenticated ? (
            React.createElement(Button, { asChild: true, size: "lg", __self: this, __source: {fileName: _jsxFileName, lineNumber: 24}}
              , React.createElement(Link, { to: isAdmin ? "/admin" : "/dashboard", __self: this, __source: {fileName: _jsxFileName, lineNumber: 25}}, "Go to "
                  , isAdmin ? "Admin Dashboard" : "Your Dashboard"
              )
            )
          ) : (
            React.createElement('div', { className: "flex flex-col sm:flex-row justify-center gap-4"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 30}}
              , React.createElement(Button, { asChild: true, size: "lg", __self: this, __source: {fileName: _jsxFileName, lineNumber: 31}}
                , React.createElement(Link, { to: "/login", __self: this, __source: {fileName: _jsxFileName, lineNumber: 32}}
                  , React.createElement(MessageSquare, { className: "mr-2 h-5 w-5"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 33}} ), "Login"

                )
              )
              , React.createElement(Button, { asChild: true, size: "lg", variant: "outline", __self: this, __source: {fileName: _jsxFileName, lineNumber: 37}}
                , React.createElement(Link, { to: "/signup", __self: this, __source: {fileName: _jsxFileName, lineNumber: 38}}, "Sign Up to Get Started"

                )
              )
            )
          )
        )

        , React.createElement('div', { className: "mt-20", __self: this, __source: {fileName: _jsxFileName, lineNumber: 46}}
          , React.createElement('h2', { className: "text-2xl font-bold text-center mb-12"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 47}}, "How It Works"  )
          , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 48}}
            , React.createElement(Card, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 49}}
              , React.createElement(CardContent, { className: "pt-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 50}}
                , React.createElement('div', { className: "text-center mb-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 51}}
                  , React.createElement('div', { className: "inline-flex items-center justify-center p-3 bg-blue-100 rounded-full"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 52}}
                    , React.createElement(MessageSquare, { className: "h-6 w-6 text-blue-700"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 53}} )
                  )
                )
                , React.createElement('h3', { className: "text-xl font-medium text-center mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 56}}, "Submit Feedback" )
                , React.createElement('p', { className: "text-gray-600 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 57}}, "Choose an entity, select a category, provide details, and submit your feedback."

                )
              )
            )

            , React.createElement(Card, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 63}}
              , React.createElement(CardContent, { className: "pt-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 64}}
                , React.createElement('div', { className: "text-center mb-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 65}}
                  , React.createElement('div', { className: "inline-flex items-center justify-center p-3 bg-yellow-100 rounded-full"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 66}}
                    , React.createElement(Clock, { className: "h-6 w-6 text-yellow-700"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 67}} )
                  )
                )
                , React.createElement('h3', { className: "text-xl font-medium text-center mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 70}}, "Track Status" )
                , React.createElement('p', { className: "text-gray-600 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 71}}, "Monitor the status of your feedback as it's reviewed and resolved by administrators."

                )
              )
            )

            , React.createElement(Card, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 77}}
              , React.createElement(CardContent, { className: "pt-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 78}}
                , React.createElement('div', { className: "text-center mb-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 79}}
                  , React.createElement('div', { className: "inline-flex items-center justify-center p-3 bg-green-100 rounded-full"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}}
                    , React.createElement(BadgeCheck, { className: "h-6 w-6 text-green-700"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 81}} )
                  )
                )
                , React.createElement('h3', { className: "text-xl font-medium text-center mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 84}}, "Get Responses" )
                , React.createElement('p', { className: "text-gray-600 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 85}}, "Receive responses to your feedback directly through the platform or via email."

                )
              )
            )
          )
        )

        , React.createElement('div', { className: "mt-20 bg-slate-50 p-8 rounded-lg"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 93}}
          , React.createElement('h2', { className: "text-2xl font-bold text-center mb-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 94}}, "Feedback Categories" )
          , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-6"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 95}}
            , React.createElement('div', { className: "flex flex-col items-center p-6 bg-white rounded-lg shadow-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 96}}
              , React.createElement(BadgeAlert, { className: "h-10 w-10 text-feedback-complaint mb-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 97}} )
              , React.createElement('h3', { className: "text-xl font-medium mb-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 98}}, "Complaints")
              , React.createElement('p', { className: "text-center text-gray-600" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 99}}, "Report issues or problems that need to be addressed"

              )
            )

            , React.createElement('div', { className: "flex flex-col items-center p-6 bg-white rounded-lg shadow-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 104}}
              , React.createElement(BadgeInfo, { className: "h-10 w-10 text-feedback-suggestion mb-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 105}} )
              , React.createElement('h3', { className: "text-xl font-medium mb-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}}, "Suggestions")
              , React.createElement('p', { className: "text-center text-gray-600" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 107}}, "Share ideas for improvements or new features"

              )
            )

            , React.createElement('div', { className: "flex flex-col items-center p-6 bg-white rounded-lg shadow-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 112}}
              , React.createElement(BadgeCheck, { className: "h-10 w-10 text-feedback-compliment mb-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 113}} )
              , React.createElement('h3', { className: "text-xl font-medium mb-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 114}}, "Compliments")
              , React.createElement('p', { className: "text-center text-gray-600" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 115}}, "Recognize excellent service or positive experiences"

              )
            )
          )
        )
      )
    )
  );
};

export default Index;
