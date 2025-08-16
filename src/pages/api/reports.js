// src/pages/api/reports.js
import { supabase } from "../../lib/supabaseClient";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { reporter, reported, category, reason, time } = req.body;

      if (!reporter || !reported || !category || !reason || !time) {
        return res.status(400).json({ error: "Missing required report fields." });
      }

      const { data, error } = await supabase
        .from("reports")
        .insert([
          {
            reporter,
            reported,
            category,
            reason,
            created_at: new Date(time * 1000).toISOString(), // convert Unix time to ISO
          },
        ]);

      if (error) {
        console.error("Supabase insert error:", error);
        return res.status(500).json({ error: "Failed to save report." });
      }

      return res.status(200).json({ success: true, report: data[0] });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Internal server error." });
    }
  }

  if (req.method === "GET") {
    try {
      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase select error:", error);
        return res.status(500).json({ error: "Failed to fetch reports." });
      }

      return res.status(200).json({ success: true, reports: data });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Internal server error." });
    }
  }

  res.setHeader("Allow", ["POST", "GET"]);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
