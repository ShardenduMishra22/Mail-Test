import dotenv from "dotenv";
import { createTransport } from "nodemailer";

dotenv.config();

export const SendEmail = async ({ to_email }) => {
  try {
    const transporter = createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_ID,
        pass: process.env.MAIL_PASS,
      },
    });

    const emailBody = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>OTP Verification</title>
        </head>
        <body>
        <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px;">
      <div style="background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);">
        
        <div style="background: linear-gradient(135deg, #ff6b6b, #4ecdc4); color: white; text-align: center; padding: 40px 30px;">
          <h1 style="font-size: 32px; font-weight: 700; margin: 0 0 10px 0;">🚀 Level Up Your Dev Skills</h1>
          <div style="font-size: 18px; opacity: 0.9;">Master the technologies that matter</div>
        </div>
        
        <div style="padding: 40px 30px;">
          <div style="background: linear-gradient(90deg, #ff6b6b, #feca57); color: white; text-align: center; padding: 20px; margin-bottom: 30px; border-radius: 12px; font-weight: 600;">
            ⏰ Limited Time: Advanced courses with expert mentorship available now!
          </div>
          
          <div style="text-align: center; margin-bottom: 40px;">
            <h2 style="font-size: 24px; color: #2d3748; margin-bottom: 15px; font-weight: 600;">Ready to become a 10x developer?</h2>
            <p style="font-size: 16px; color: #718096; margin: 0;">Join thousands of developers who've accelerated their careers.</p>
          </div>
          
          <div style="background: #f8f9fa; border-radius: 12px; padding: 25px; text-align: center; margin-bottom: 30px; border-left: 4px solid #4ecdc4;">
            <div style="font-size: 16px; color: #495057; font-style: italic; margin-bottom: 15px;">
              "These courses transformed my career. I landed a senior role within 6 months!" - Priya S.
            </div>
            <div style="display: flex; justify-content: space-around;">
              <div style="text-align: center;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">50K+</div>
                <div style="font-size: 12px; color: #718096;">STUDENTS</div>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">95%</div>
                <div style="font-size: 12px; color: #718096;">SUCCESS</div>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">4.9/5</div>
                <div style="font-size: 12px; color: #718096;">RATING</div>
              </div>
            </div>
          </div>
          
          <div style="margin-bottom: 40px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; padding: 30px 25px; text-align: center; color: white; margin-bottom: 20px; transition: transform 0.3s ease;">
              <div style="font-size: 20px; font-weight: 700; margin-bottom: 12px;">⚛️ Namaste React</div>
              <div style="font-size: 14px; opacity: 0.9; margin-bottom: 25px;">Build production-ready React apps with modern patterns</div>
              <a href="https://namastedev.com/learn/namaste-react?_aff=1754221209383" style="display: inline-block; background: #ffffff; color: #667eea; padding: 14px 30px; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);">
                Start Learning →
              </a>
            </div>
            
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; padding: 30px 25px; text-align: center; color: white; margin-bottom: 20px;">
              <div style="font-size: 20px; font-weight: 700; margin-bottom: 12px;">🏗️ Frontend System Design</div>
              <div style="font-size: 14px; opacity: 0.9; margin-bottom: 25px;">Design scalable frontend architectures like a pro</div>
              <a href="https://namastedev.com/learn/namaste-frontend-system-design?_aff=1754221209383" style="display: inline-block; background: #ffffff; color: #667eea; padding: 14px 30px; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);">
                Master Design →
              </a>
            </div>
            
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; padding: 30px 25px; text-align: center; color: white;">
              <div style="font-size: 20px; font-weight: 700; margin-bottom: 12px;">🚀 Namaste Node.js</div>
              <div style="font-size: 14px; opacity: 0.9; margin-bottom: 25px;">Build robust backend systems with Node.js</div>
              <a href="https://namastedev.com/learn/namaste-node?_aff=1754221209383" style="display: inline-block; background: #ffffff; color: #667eea; padding: 14px 30px; text-decoration: none; border-radius: 50px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);">
                Go Backend →
              </a>
            </div>
          </div>
        </div>
        
        <div style="background: #f8f9fa; text-align: center; padding: 30px; color: #718096; font-size: 14px;">
          <p style="margin: 0 0 10px 0;"><strong style="color: #2d3748;">Don't let this opportunity slip away.</strong></p>
          <p style="margin: 0;">Your future self will thank you for taking action today.</p>
        </div>
      </div>
    </div>
        </body>
      </html>
    `;

    const mailOptions = {
        from: process.env.MAIL_ID,
        to: to_email,
        subject: ``,
        html: emailBody,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error while sending email: ", error);
  }
};
