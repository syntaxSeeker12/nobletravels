import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";

export default function ServiceCard({ icon, title, desc }) {
  return (
    <Card className="rounded-3xl border-white/60 shadow-xl">
      <CardHeader className="flex flex-row items-center gap-3">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-rose-500 via-orange-500 to-yellow-400 text-white shadow">
          {icon}
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-700 text-sm">{desc}</p>
      </CardContent>
    </Card>
  );
}
