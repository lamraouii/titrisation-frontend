"use client";

import { useEffect, useState } from "react";
import { getOperations } from "@/services/operations";

export default function Home() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getOperations().then(setData);
  }, []);

  return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">
          Titrisation Benchmark Platform
        </h1>

        <pre className="mt-4 bg-gray-100 p-4 rounded">
        {JSON.stringify(data, null, 2)}
      </pre>
      </div>
  );
}