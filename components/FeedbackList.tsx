
"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface Feedback {
  _id: string;
  title: string;
  description: string;
  status: string;
  upvotes: number;
}

const FeedbackList: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);


  const fetchFeedbacks = async () => {
    try {
      const res = await fetch("/api/feedback");
      const data = await res.json();
      setFeedbacks(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error("Failed to fetch feedbacks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleUpvote = async (id: string) => {
    try {
      const res = await fetch(`/api/feedback/${id}/upvote`, {
        method: "POST",
      });
      const data = await res.json();

      if (!res.ok || !data.data) return;

      setFeedbacks((prev) =>
        prev.map((item) => (item._id === id ? data.data : item))
      );
    } catch (err) {
      console.error("Error while upvoting", err);
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-10 text-gray-600">
        Loading feedbacks...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
          User Feedback
        </h1>

        {feedbacks.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm border">
            <p className="text-gray-500 text-lg">
              No feedback available yet...
            </p>
          </div>
        )}

        <div className="space-y-6">
          {feedbacks.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg p-6 border hover:shadow-xl transition"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {item.title}
                    </h2>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.status === "open"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.status.toUpperCase()}
                    </span>

                    <Link
                      href={`/feedback/${item._id}/edit`}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                    >
                      Update
                    </Link>
                  </div>

                  <p className="text-gray-600">{item.description}</p>
                </div>

                <button
                  onClick={() => handleUpvote(item._id)}
                  className="flex flex-col items-center p-4 rounded-xl hover:bg-gray-100"
                >
                  <span className="text-3xl">👍</span>
                  <span className="text-xl font-bold">{item.upvotes}</span>
                  <span className="text-sm text-gray-500">Votes</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedbackList;
