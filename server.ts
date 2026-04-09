import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Enquiry Form
  app.post("/api/enquiry", async (req, res) => {
    const { name, phone, email, course, classType, batch, message } = req.body;

    try {
      // 1. Store in Google Sheets (if configured)
      if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY && process.env.GOOGLE_SHEET_ID) {
        try {
          const serviceAccountAuth = new JWT({
            email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
            scopes: ["https://www.googleapis.com/auth/spreadsheets"],
          });

          const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID, serviceAccountAuth);
          await doc.loadInfo();
          const sheet = doc.sheetsByIndex[0];
          await sheet.addRow({
            Timestamp: new Date().toLocaleString(),
            Name: name,
            Phone: phone,
            Email: email,
            Course: course,
            "Class Type": classType,
            Batch: batch,
            Message: message || "",
          });
          console.log("Data added to Google Sheets");
        } catch (sheetError) {
          console.error("Error adding to Google Sheets:", sheetError);
          // Continue even if sheet fails, we still want to send email
        }
      } else {
        console.log("Google Sheets not configured, skipping...");
      }

      // 2. Send Confirmation Email (if configured)
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS,
            },
          });

          const mailOptions = {
            from: `"Hindi Tuition Centre" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Enquiry Received - Hindi Tuition Centre",
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px;">
                <h2 style="color: #3b82f6;">Thank You for Your Enquiry!</h2>
                <p>Dear ${name},</p>
                <p>We have received your enquiry for Hindi Tuition. Our team will contact you shortly.</p>
                
                <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin: 20px 0;">
                  <h3 style="margin-top: 0; font-size: 16px;">Summary of your enquiry:</h3>
                  <ul style="list-style: none; padding: 0;">
                    <li><strong>Course:</strong> ${course}</li>
                    <li><strong>Class Type:</strong> ${classType}</li>
                    <li><strong>Batch:</strong> ${batch}</li>
                  </ul>
                </div>

                <p><strong>Contact Details:</strong></p>
                <p>Phone: +91 90947 25434</p>
                <p>WhatsApp: <a href="https://wa.me/919094725434">Click here to chat</a></p>

                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
                <p style="font-size: 12px; color: #64748b;">This is an automated message. Please do not reply to this email.</p>
              </div>
            `,
          };

          await transporter.sendMail(mailOptions);
          console.log("Confirmation email sent");
        } catch (emailError) {
          console.error("Error sending email:", emailError);
        }
      } else {
        console.log("Email not configured, skipping...");
      }

      res.status(200).json({ success: true, message: "Enquiry submitted successfully!" });
    } catch (error) {
      console.error("Enquiry submission error:", error);
      res.status(500).json({ success: false, message: "Something went wrong. Please try again later." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
