import { RequestHandler } from "express";

export const handleContact: RequestHandler = (req, res) => {
  const { name, email, company, message } = req.body ?? {};
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }
  // In a real app, forward to a ticketing/email service.
  return res.json({ ok: true });
};
