"use client";

import MainLayout from "@/components/layout/MainLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500">Manage your preferences</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Name" placeholder="Your name" />
            <Input label="Email" type="email" placeholder="your@email.com" />
            <Button>Save Profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Study Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Default Session Duration"
              options={[
                { value: "25", label: "25 minutes (Pomodoro)" },
                { value: "45", label: "45 minutes" },
                { value: "60", label: "60 minutes" },
                { value: "90", label: "90 minutes" },
              ]}
            />
            <Select
              label="Break Duration"
              options={[
                { value: "5", label: "5 minutes" },
                { value: "10", label: "10 minutes" },
                { value: "15", label: "15 minutes" },
              ]}
            />
            <Select
              label="AI Model"
              options={[
                { value: "gpt-4o-mini", label: "GPT-4o Mini (Fast)" },
                { value: "gpt-4o", label: "GPT-4o (Advanced)" },
              ]}
            />
            <Button>Save Preferences</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="OpenAI API Key" type="password" placeholder="sk-..." />
            <p className="text-xs text-gray-500">
              Your API key is stored securely and used for AI features.
            </p>
            <Button>Save API Key</Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
